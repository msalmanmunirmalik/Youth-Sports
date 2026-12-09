<?php

namespace App\Controllers\Api;

class FacilityController extends BaseApiController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('facilities')->where('is_active', true);

        $city = $this->request->getGet('city');
        if (!empty($city)) {
            $builder->where('city', $city);
        }

        $type = $this->request->getGet('type');
        if (!empty($type)) {
            $builder->where('facility_type', $type);
        }

        $facilities = $builder->orderBy('rating', 'DESC')->get()->getResult();
        return $this->respondSuccess($facilities);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $facility = $db->table('facilities')
            ->select('facilities.*, users.name as owner_name, users.phone as owner_phone')
            ->join('users', 'users.id = facilities.owner_id')
            ->where('facilities.id', $id)
            ->get()->getRow();

        if (!$facility) {
            return $this->respondError('Facility not found', 404);
        }

        return $this->respondSuccess($facility);
    }

    public function bookSlot($id = null)
    {
        $rules = [
            'booking_date' => 'required|valid_date',
            'start_time'   => 'required',
            'end_time'     => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->respondError('Validation failed', 422, $this->validator->getErrors());
        }

        $input = $this->request->getJSON(true) ?? $this->request->getPost();
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        $facility = $db->table('facilities')->where('id', $id)->get()->getRow();
        if (!$facility) {
            return $this->respondError('Facility not found', 404);
        }

        $uuid = 'book-' . bin2hex(random_bytes(6));
        $db->table('bookings')->insert([
            'uuid'         => $uuid,
            'facility_id'  => $id,
            'user_id'      => $authUser->user_id,
            'booking_date' => $input['booking_date'],
            'start_time'   => $input['start_time'],
            'end_time'     => $input['end_time'],
            'total_amount' => $facility->hourly_rate,
            'status'       => 'pending',
            'customer_notes' => $input['customer_notes'] ?? null,
            'created_at'   => date('Y-m-d H:i:s')
        ]);

        return $this->respondSuccess(['uuid' => $uuid], 'Booking request submitted to facility owner', 201);
    }
}
