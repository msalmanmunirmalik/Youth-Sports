<?php

namespace App\Controllers\Api;

class PathwayController extends BaseApiController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $authUser = $this->request->authUser ?? null;
        $userId = $authUser->user_id ?? null;
        $role = $authUser->active_role ?? $authUser->role ?? 'player';

        $pathways = $db->table('pathways')
            ->select('pathways.*, pathway_partners.name as partner_name, users.name as posted_by_name')
            ->join('pathway_partners', 'pathway_partners.id = pathways.partner_id', 'left')
            ->join('users', 'users.id = pathways.posted_by', 'left')
            ->orderBy('pathways.created_at', 'DESC')
            ->get()
            ->getResult();

        $partners = $db->table('pathway_partners')->orderBy('name', 'ASC')->get()->getResult();

        $requestBuilder = $db->table('pathway_requests')->orderBy('created_at', 'DESC');
        if (!in_array($role, ['advisor', 'admin'], true)) {
            $requestBuilder->where('athlete_id', $userId ?: 0);
        }
        $requests = $requestBuilder->get()->getResult();

        $paymentBuilder = $db->table('pathway_payments')->orderBy('paid_at', 'DESC');
        if (!in_array($role, ['advisor', 'admin'], true)) {
            $paymentBuilder->where('athlete_id', $userId ?: 0);
        }
        $payments = $paymentBuilder->get()->getResult();

        return $this->respondSuccess([
            'pathways' => $pathways,
            'partners' => $partners,
            'requests' => $requests,
            'payments' => $payments
        ]);
    }

    public function create()
    {
        $rules = [
            'title' => 'required|min_length[3]',
            'type'  => 'required|in_list[scholarship,admission,sponsorship,brand,trial]',
            'sport' => 'required',
            'city'  => 'required',
            'offer' => 'required'
        ];
        if (!$this->validate($rules)) {
            return $this->respondError('Validation failed', 422, $this->validator->getErrors());
        }

        $input = $this->request->getJSON(true) ?? [];
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();
        $role = $authUser->active_role ?? $authUser->role ?? '';
        if (!in_array($role, ['advisor', 'partner', 'admin'], true)) {
            return $this->respondError('Only an advisor or a partner can post a pathway.', 403);
        }

        $partnerName = $input['partner'] ?? ($authUser->name ?? 'Partner');
        $partner = $db->table('pathway_partners')->where('name', $partnerName)->get()->getRow();
        if (!$partner) {
            $partnerUuid = 'pt-' . bin2hex(random_bytes(4));
            $db->table('pathway_partners')->insert([
                'uuid'    => $partnerUuid,
                'user_id' => $authUser->user_id,
                'name'    => $partnerName,
                'kind'    => $input['kind'] ?? 'University',
                'city'    => $input['city'],
                'offers'  => $input['offer']
            ]);
            $partnerId = $db->insertID();
        } else {
            $partnerId = $partner->id;
        }

        $uuid = 'pw-' . bin2hex(random_bytes(4));
        $db->table('pathways')->insert([
            'uuid'       => $uuid,
            'partner_id' => $partnerId,
            'posted_by'  => $authUser->user_id,
            'type'       => $input['type'],
            'title'      => $input['title'],
            'city'       => $input['city'],
            'country'    => $input['country'] ?? 'Pakistan',
            'sport'      => $input['sport'],
            'min_level'  => $input['minLevel'] ?? null,
            'study_json' => json_encode($input['study'] ?? []),
            'offer'      => $input['offer'],
            'deadline'   => $input['deadline'] ?? 'Open'
        ]);

        return $this->respondSuccess(['uuid' => $uuid], 'Pathway posted', 201);
    }

    public function requestAssessment()
    {
        $authUser = $this->request->authUser;
        $input = $this->request->getJSON(true) ?? [];
        $db = \Config\Database::connect();

        $open = $db->table('pathway_requests')
            ->where('athlete_id', $authUser->user_id)
            ->where('status !=', 'answered')
            ->get()
            ->getRow();
        if ($open) {
            return $this->respondSuccess($open, 'You already have an open assessment.');
        }

        $uuid = 'req-' . bin2hex(random_bytes(4));
        $db->table('pathway_requests')->insert([
            'uuid'       => $uuid,
            'athlete_id' => $authUser->user_id,
            'note'       => $input['note'] ?? '',
            'fee'        => 4500,
            'status'     => 'awaiting_payment',
            'file_json'  => json_encode($input['file'] ?? [])
        ]);

        return $this->respondSuccess(['uuid' => $uuid, 'fee' => 4500, 'status' => 'awaiting_payment'], 'Assessment opened. The fee is still due.', 201);
    }

    public function pay($id = null)
    {
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();
        $request = $db->table('pathway_requests')->where('id', $id)->get()->getRow();
        if (!$request) {
            return $this->respondError('Request not found.', 404);
        }
        if ((int) $request->athlete_id !== (int) $authUser->user_id) {
            return $this->respondError('This request belongs to another athlete.', 403);
        }
        if ($request->status !== 'awaiting_payment') {
            return $this->respondSuccess($request, 'Already paid.');
        }

        $reference = 'PSP-' . strtoupper(base_convert((string) time(), 10, 36));
        $db->table('pathway_payments')->insert([
            'uuid'       => 'pay-' . bin2hex(random_bytes(4)),
            'request_id' => $request->id,
            'athlete_id' => $authUser->user_id,
            'amount'     => $request->fee,
            'reference'  => $reference
        ]);
        $db->table('pathway_requests')->where('id', $request->id)->update(['status' => 'paid']);

        return $this->respondSuccess(['reference' => $reference, 'amount' => $request->fee], 'Fee received.');
    }

    public function shortlist($id = null)
    {
        $authUser = $this->request->authUser;
        $role = $authUser->active_role ?? $authUser->role ?? '';
        if (!in_array($role, ['advisor', 'admin'], true)) {
            return $this->respondError('Only an advisor can return a shortlist.', 403);
        }

        $input = $this->request->getJSON(true) ?? [];
        $ids = array_slice($input['pathwayIds'] ?? [], 0, 3);
        if (count($ids) === 0) {
            return $this->respondError('Choose at least one pathway.', 422);
        }

        $db = \Config\Database::connect();
        $request = $db->table('pathway_requests')->where('id', $id)->get()->getRow();
        if (!$request) {
            return $this->respondError('Request not found.', 404);
        }
        if ($request->status !== 'paid') {
            return $this->respondError('The fee has not been paid.', 422);
        }

        $db->table('pathway_requests')->where('id', $id)->update([
            'status'        => 'answered',
            'shortlist_json'=> json_encode($ids),
            'advisor_id'    => $authUser->user_id,
            'advisor_note'  => $input['note'] ?? '',
            'answered_at'   => date('Y-m-d H:i:s')
        ]);

        return $this->respondSuccess(['id' => $id], 'Shortlist returned.');
    }
}
