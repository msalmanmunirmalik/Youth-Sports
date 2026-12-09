<?php

namespace App\Controllers\Api;

class TournamentController extends BaseApiController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('tournaments')
            ->select('tournaments.*, sports.name as sport_name, users.name as organizer_name')
            ->join('sports', 'sports.id = tournaments.sport_id')
            ->join('users', 'users.id = tournaments.organizer_id');

        $status = $this->request->getGet('status');
        if (!empty($status)) {
            $builder->where('tournaments.status', $status);
        }

        $city = $this->request->getGet('city');
        if (!empty($city)) {
            $builder->where('tournaments.city', $city);
        }

        $tournaments = $builder->orderBy('tournaments.start_date', 'ASC')->get()->getResult();
        return $this->respondSuccess($tournaments);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $tournament = $db->table('tournaments')
            ->select('tournaments.*, sports.name as sport_name, users.name as organizer_name')
            ->join('sports', 'sports.id = tournaments.sport_id')
            ->join('users', 'users.id = tournaments.organizer_id')
            ->where('tournaments.id', $id)
            ->get()->getRow();

        if (!$tournament) {
            return $this->respondError('Tournament not found', 404);
        }

        $registrations = $db->table('tournament_registrations')
            ->select('tournament_registrations.*, teams.name as team_name, teams.city, teams.logo_url')
            ->join('teams', 'teams.id = tournament_registrations.team_id')
            ->where('tournament_registrations.tournament_id', $id)
            ->get()->getResult();

        $fixtures = $db->table('fixtures')
            ->select('fixtures.*, t1.name as team_a_name, t2.name as team_b_name')
            ->join('teams as t1', 't1.id = fixtures.team_a_id')
            ->join('teams as t2', 't2.id = fixtures.team_b_id')
            ->where('fixtures.tournament_id', $id)
            ->orderBy('fixtures.scheduled_at', 'ASC')
            ->get()->getResult();

        $standings = $db->table('standings')
            ->select('standings.*, teams.name as team_name, teams.logo_url')
            ->join('teams', 'teams.id = standings.team_id')
            ->where('standings.tournament_id', $id)
            ->orderBy('standings.points', 'DESC')
            ->orderBy('standings.net_run_rate_or_gd', 'DESC')
            ->get()->getResult();

        return $this->respondSuccess([
            'tournament'    => $tournament,
            'registrations' => $registrations,
            'fixtures'      => $fixtures,
            'standings'     => $standings
        ]);
    }

    public function create()
    {
        $rules = [
            'title'                 => 'required|min_length[5]',
            'sport_id'              => 'required|is_natural_no_zero',
            'format'                => 'required|in_list[knockout,round_robin,group_stage,league]',
            'city'                  => 'required',
            'venue'                 => 'required',
            'start_date'            => 'required|valid_date',
            'end_date'              => 'required|valid_date',
            'registration_deadline' => 'required|valid_date'
        ];

        if (!$this->validate($rules)) {
            return $this->respondError('Validation failed', 422, $this->validator->getErrors());
        }

        $input = $this->request->getJSON(true) ?? $this->request->getPost();
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        $uuid = 'tourn-' . bin2hex(random_bytes(6));
        $slug = url_title($input['title'], '-', true) . '-' . substr($uuid, -4);

        $db->table('tournaments')->insert([
            'uuid'                  => $uuid,
            'title'                 => $input['title'],
            'slug'                  => $slug,
            'organizer_id'          => $authUser->user_id,
            'sport_id'              => $input['sport_id'],
            'format'                => $input['format'],
            'city'                  => $input['city'],
            'venue'                 => $input['venue'],
            'start_date'            => $input['start_date'],
            'end_date'              => $input['end_date'],
            'registration_deadline' => $input['registration_deadline'],
            'max_teams'             => $input['max_teams'] ?? 16,
            'entry_fee'             => $input['entry_fee'] ?? 0.00,
            'prize_pool'            => $input['prize_pool'] ?? 0.00,
            'rules_text'            => $input['rules_text'] ?? null,
            'status'                => 'registration_open',
            'created_at'            => date('Y-m-d H:i:s')
        ]);

        return $this->respondSuccess(['id' => $db->insertID(), 'slug' => $slug], 'Tournament created successfully', 201);
    }
}
