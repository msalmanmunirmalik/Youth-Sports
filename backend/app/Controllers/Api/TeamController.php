<?php

namespace App\Controllers\Api;

class TeamController extends BaseApiController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('teams')
            ->select('teams.*, sports.name as sport_name, users.name as manager_name')
            ->join('sports', 'sports.id = teams.sport_id')
            ->join('users', 'users.id = teams.manager_id');

        $city = $this->request->getGet('city');
        if (!empty($city)) {
            $builder->where('teams.city', $city);
        }

        $sport = $this->request->getGet('sport');
        if (!empty($sport)) {
            $builder->where('sports.slug', $sport);
        }

        $teams = $builder->orderBy('teams.matches_played', 'DESC')->get()->getResult();
        return $this->respondSuccess($teams);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $team = $db->table('teams')
            ->select('teams.*, sports.name as sport_name, users.name as manager_name')
            ->join('sports', 'sports.id = teams.sport_id')
            ->join('users', 'users.id = teams.manager_id')
            ->where('teams.id', $id)
            ->get()->getRow();

        if (!$team) {
            return $this->respondError('Team not found', 404);
        }

        $members = $db->table('team_members')
            ->select('team_members.*, users.name as player_name, users.city, user_profiles.avatar_url, user_profiles.skill_level')
            ->join('users', 'users.id = team_members.user_id')
            ->join('user_profiles', 'user_profiles.user_id = users.id', 'left')
            ->where('team_members.team_id', $id)
            ->get()->getResult();

        return $this->respondSuccess([
            'team'    => $team,
            'members' => $members
        ]);
    }

    public function create()
    {
        $rules = [
            'name'     => 'required|min_length[3]|max_length[120]',
            'sport_id' => 'required|is_natural_no_zero',
            'city'     => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->respondError('Validation failed', 422, $this->validator->getErrors());
        }

        $input = $this->request->getJSON(true) ?? $this->request->getPost();
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        $uuid = 'team-' . bin2hex(random_bytes(6));
        $slug = url_title($input['name'], '-', true) . '-' . substr($uuid, -4);

        $db->transStart();
        $db->table('teams')->insert([
            'uuid'               => $uuid,
            'name'               => $input['name'],
            'slug'               => $slug,
            'manager_id'         => $authUser->user_id,
            'sport_id'           => $input['sport_id'],
            'city'               => $input['city'],
            'logo_url'           => $input['logo_url'] ?? null,
            'cover_url'          => $input['cover_url'] ?? null,
            'description'        => $input['description'] ?? null,
            'recruitment_status' => $input['recruitment_status'] ?? 'open',
            'recruitment_notes'  => $input['recruitment_notes'] ?? null,
            'home_ground'        => $input['home_ground'] ?? null,
            'created_at'         => date('Y-m-d H:i:s')
        ]);
        $teamId = $db->insertID();

        // Add manager as captain
        $db->table('team_members')->insert([
            'team_id' => $teamId,
            'user_id' => $authUser->user_id,
            'role'    => 'captain',
            'status'  => 'active'
        ]);

        $db->transComplete();

        return $this->respondSuccess(['id' => $teamId, 'slug' => $slug], 'Team created successfully', 201);
    }
}
