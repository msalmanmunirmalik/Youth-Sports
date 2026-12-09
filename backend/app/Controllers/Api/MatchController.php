<?php

namespace App\Controllers\Api;

class MatchController extends BaseApiController
{
    /**
     * List matches with multi-criteria filters & pagination
     */
    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('matches')
            ->select('matches.*, sports.name as sport_name, sports.slug as sport_slug, users.name as creator_name')
            ->join('sports', 'sports.id = matches.sport_id')
            ->join('users', 'users.id = matches.creator_id');

        // Filters
        $sport = $this->request->getGet('sport');
        if (!empty($sport)) {
            $builder->where('sports.slug', $sport);
        }

        $city = $this->request->getGet('city');
        if (!empty($city)) {
            $builder->where('matches.city', $city);
        }

        $status = $this->request->getGet('status');
        if (!empty($status)) {
            $builder->where('matches.status', $status);
        }

        $skill = $this->request->getGet('skill');
        if (!empty($skill) && $skill !== 'all') {
            $builder->where('matches.skill_level', $skill);
        }

        $page = (int)($this->request->getGet('page') ?? 1);
        $perPage = (int)($this->request->getGet('per_page') ?? 12);
        $total = $builder->countAllResults(false);

        $matches = $builder->orderBy('matches.start_time', 'ASC')
            ->limit($perPage, ($page - 1) * $perPage)
            ->get()->getResult();

        return $this->respondPaginated($matches, $total, $page, $perPage);
    }

    /**
     * Show match details including participants and result
     */
    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $match = $db->table('matches')
            ->select('matches.*, sports.name as sport_name, users.name as creator_name')
            ->join('sports', 'sports.id = matches.sport_id')
            ->join('users', 'users.id = matches.creator_id')
            ->where('matches.id', $id)
            ->get()->getRow();

        if (!$match) {
            return $this->respondError('Match not found', 404);
        }

        // Fetch participants
        $participants = $db->table('match_participants')
            ->select('match_participants.*, users.name as user_name, users.city as user_city, user_profiles.avatar_url, user_profiles.playing_position')
            ->join('users', 'users.id = match_participants.user_id')
            ->join('user_profiles', 'user_profiles.user_id = users.id', 'left')
            ->where('match_participants.match_id', $id)
            ->get()->getResult();

        // Fetch result if completed
        $result = $db->table('match_results')->where('match_id', $id)->get()->getRow();

        return $this->respondSuccess([
            'match'        => $match,
            'participants' => $participants,
            'result'       => $result
        ]);
    }

    /**
     * Organize / Create a new match
     */
    public function create()
    {
        $rules = [
            'title'            => 'required|min_length[5]',
            'sport_id'         => 'required|is_natural_no_zero',
            'match_format'     => 'required',
            'city'             => 'required',
            'venue_name'       => 'required',
            'start_time'       => 'required',
            'required_players' => 'required|is_natural_no_zero'
        ];

        if (!$this->validate($rules)) {
            return $this->respondError('Validation failed', 422, $this->validator->getErrors());
        }

        $input = $this->request->getJSON(true) ?? $this->request->getPost();
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        $uuid = 'match-' . bin2hex(random_bytes(6));

        $db->transStart();

        $db->table('matches')->insert([
            'uuid'              => $uuid,
            'title'             => $input['title'],
            'sport_id'          => $input['sport_id'],
            'creator_id'        => $authUser->user_id,
            'match_type'        => $input['match_type'] ?? 'friendly',
            'match_format'      => $input['match_format'],
            'visibility'        => $input['visibility'] ?? 'public',
            'status'            => 'upcoming',
            'city'              => $input['city'],
            'venue_name'        => $input['venue_name'],
            'venue_address'     => $input['venue_address'] ?? null,
            'latitude'          => $input['latitude'] ?? null,
            'longitude'         => $input['longitude'] ?? null,
            'start_time'        => $input['start_time'],
            'required_players'  => $input['required_players'],
            'confirmed_players' => 1,
            'skill_level'       => $input['skill_level'] ?? 'all',
            'fee_per_player'    => $input['fee_per_player'] ?? 0.00,
            'rules_notes'       => $input['rules_notes'] ?? null,
            'created_at'        => date('Y-m-d H:i:s')
        ]);
        $matchId = $db->insertID();

        // Creator automatically joins as captain of side_a
        $db->table('match_participants')->insert([
            'match_id'  => $matchId,
            'user_id'   => $authUser->user_id,
            'team_side' => 'side_a',
            'role'      => 'captain',
            'status'    => 'confirmed'
        ]);

        $db->transComplete();

        return $this->respondSuccess(['id' => $matchId, 'uuid' => $uuid], 'Match organized successfully', 201);
    }

    /**
     * Join match
     */
    public function joinMatch($id = null)
    {
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        $match = $db->table('matches')->where('id', $id)->get()->getRow();
        if (!$match) {
            return $this->respondError('Match not found', 404);
        }

        if ($match->status !== 'upcoming') {
            return $this->respondError('Cannot join a match that is already live, completed, or cancelled', 400);
        }

        if ($match->confirmed_players >= $match->required_players) {
            return $this->respondError('Match roster is already full', 400);
        }

        // Check if already registered
        $existing = $db->table('match_participants')
            ->where('match_id', $id)
            ->where('user_id', $authUser->user_id)
            ->get()->getRow();

        if ($existing) {
            return $this->respondError('You are already registered for this match', 400);
        }

        $db->transStart();
        $db->table('match_participants')->insert([
            'match_id'  => $id,
            'user_id'   => $authUser->user_id,
            'team_side' => 'unassigned',
            'role'      => 'player',
            'status'    => 'confirmed'
        ]);

        $db->table('matches')->where('id', $id)->increment('confirmed_players');
        $db->transComplete();

        return $this->respondSuccess(null, 'Successfully joined match');
    }

    /**
     * Record match result and publish score
     */
    public function recordResult($id = null)
    {
        $rules = [
            'score_side_a'   => 'required',
            'score_side_b'   => 'required',
            'result_summary' => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->respondError('Validation failed', 422, $this->validator->getErrors());
        }

        $input = $this->request->getJSON(true);
        $db = \Config\Database::connect();

        $db->transStart();
        $db->table('match_results')->replace([
            'match_id'               => $id,
            'winner_team_id'         => $input['winner_team_id'] ?? null,
            'winner_side'            => $input['winner_side'] ?? 'side_a',
            'score_side_a'           => $input['score_side_a'],
            'score_side_b'           => $input['score_side_b'],
            'result_summary'         => $input['result_summary'],
            'player_of_the_match_id' => $input['player_of_the_match_id'] ?? null,
            'highlights_url'         => $input['highlights_url'] ?? null,
            'created_at'             => date('Y-m-d H:i:s')
        ]);

        $db->table('matches')->where('id', $id)->update(['status' => 'completed']);
        $db->transComplete();

        return $this->respondSuccess(null, 'Match result published successfully');
    }

    /**
     * Sports helper list
     */
    public function getSports()
    {
        $db = \Config\Database::connect();
        $sports = $db->table('sports')->where('is_active', true)->get()->getResult();
        return $this->respondSuccess($sports);
    }

    /**
     * Pakistani cities helper
     */
    public function getCities()
    {
        $cities = [
            'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad',
            'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Hyderabad'
        ];
        return $this->respondSuccess($cities);
    }
}
