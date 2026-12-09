<?php

namespace App\Controllers\Api;

use Firebase\JWT\JWT;
use Exception;

class AuthController extends BaseApiController
{
    /**
     * User registration with multi-role assignment
     */
    public function register()
    {
        $rules = [
            'name'     => 'required|min_length[3]|max_length[100]',
            'email'    => 'required|valid_email',
            'password' => 'required|min_length[8]',
            'city'     => 'required',
            'role'     => 'required|in_list[player,team_manager,tournament_organizer,coach,academy,facility_owner,content_creator,business]'
        ];

        if (!$this->validate($rules)) {
            return $this->respondError('Validation failed', 422, $this->validator->getErrors());
        }

        $input = $this->request->getJSON(true) ?? $this->request->getPost();
        $db = \Config\Database::connect();

        // Check email uniqueness
        $existing = $db->table('users')->where('email', $input['email'])->get()->getRow();
        if ($existing) {
            return $this->respondError('An account with this email address already exists', 409);
        }

        $uuid = 'usr-' . bin2hex(random_bytes(6));
        $passwordHash = password_hash($input['password'], PASSWORD_BCRYPT);

        $db->transStart();

        // 1. Insert user
        $db->table('users')->insert([
            'uuid'          => $uuid,
            'name'          => $input['name'],
            'email'         => $input['email'],
            'phone'         => $input['phone'] ?? null,
            'password_hash' => $passwordHash,
            'status'        => 'active',
            'is_verified'   => true,
            'city'          => $input['city'],
            'province'      => $input['province'] ?? 'Punjab',
            'created_at'    => date('Y-m-d H:i:s')
        ]);
        $userId = $db->insertID();

        // 2. Fetch role id
        $roleRow = $db->table('roles')->where('name', $input['role'])->get()->getRow();
        $roleId = $roleRow ? $roleRow->id : 1;

        $db->table('user_roles')->insert([
            'user_id'    => $userId,
            'role_id'    => $roleId,
            'is_primary' => true,
            'created_at' => date('Y-m-d H:i:s')
        ]);

        // 3. Create default user profile
        $db->table('user_profiles')->insert([
            'user_id'          => $userId,
            'bio'              => $input['bio'] ?? 'Grassroots sports enthusiast on KhelHub Pakistan.',
            'primary_sport'    => $input['primary_sport'] ?? 'Cricket',
            'skill_level'      => $input['skill_level'] ?? 'intermediate',
            'playing_position' => $input['playing_position'] ?? 'All-rounder',
            'is_available_for_matches' => true,
            'created_at'       => date('Y-m-d H:i:s')
        ]);

        $db->transComplete();

        if ($db->transStatus() === false) {
            return $this->respondError('Database transaction failed during registration', 500);
        }

        // Generate JWT
        $token = $this->generateJwt([
            'user_id' => $userId,
            'uuid'    => $uuid,
            'email'   => $input['email'],
            'name'    => $input['name'],
            'roles'   => [$input['role']],
            'active_role' => $input['role']
        ]);

        return $this->respondSuccess([
            'token' => $token,
            'user'  => [
                'id'          => $userId,
                'uuid'        => $uuid,
                'name'        => $input['name'],
                'email'       => $input['email'],
                'city'        => $input['city'],
                'roles'       => [$input['role']],
                'active_role' => $input['role']
            ]
        ], 'Registration successful', 201);
    }

    /**
     * User login & JWT issuance
     */
    public function login()
    {
        $input = $this->request->getJSON(true) ?? $this->request->getPost();
        if (empty($input['email']) || empty($input['password'])) {
            return $this->respondError('Email and password are required', 422);
        }

        $db = \Config\Database::connect();
        $user = $db->table('users')->where('email', $input['email'])->get()->getRow();

        if (!$user || !password_verify($input['password'], $user->password_hash)) {
            return $this->respondError('Invalid email or password credentials', 401);
        }

        if ($user->status !== 'active') {
            return $this->respondError('Your account has been deactivated or suspended', 403);
        }

        // Get user roles
        $rolesRows = $db->table('user_roles')
            ->select('roles.name, user_roles.is_primary')
            ->join('roles', 'roles.id = user_roles.role_id')
            ->where('user_roles.user_id', $user->id)
            ->get()->getResult();

        $roles = array_map(fn($r) => $r->name, $rolesRows);
        $primaryRole = 'player';
        foreach ($rolesRows as $r) {
            if ($r->is_primary) {
                $primaryRole = $r->name;
                break;
            }
        }

        // Update last login
        $db->table('users')->where('id', $user->id)->update(['last_login_at' => date('Y-m-d H:i:s')]);

        // Get profile
        $profile = $db->table('user_profiles')->where('user_id', $user->id)->get()->getRow();

        $token = $this->generateJwt([
            'user_id'     => $user->id,
            'uuid'        => $user->uuid,
            'email'       => $user->email,
            'name'        => $user->name,
            'roles'       => $roles,
            'active_role' => $primaryRole
        ]);

        return $this->respondSuccess([
            'token' => $token,
            'user'  => [
                'id'          => $user->id,
                'uuid'        => $user->uuid,
                'name'        => $user->name,
                'email'       => $user->email,
                'phone'       => $user->phone,
                'city'        => $user->city,
                'is_verified' => (bool)$user->is_verified,
                'roles'       => $roles,
                'active_role' => $primaryRole,
                'profile'     => $profile
            ]
        ], 'Login successful');
    }

    /**
     * Get current authenticated user profile
     */
    public function me()
    {
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();
        
        $user = $db->table('users')->where('id', $authUser->user_id)->get()->getRow();
        if (!$user) {
            return $this->respondError('User not found', 404);
        }

        $profile = $db->table('user_profiles')->where('user_id', $user->id)->get()->getRow();
        
        return $this->respondSuccess([
            'user' => [
                'id'          => $user->id,
                'uuid'        => $user->uuid,
                'name'        => $user->name,
                'email'       => $user->email,
                'phone'       => $user->phone,
                'city'        => $user->city,
                'roles'       => (array)$authUser->roles,
                'active_role' => $authUser->active_role ?? $authUser->roles[0],
                'profile'     => $profile
            ]
        ]);
    }

    /**
     * Switch active role context
     */
    public function switchActiveRole()
    {
        $input = $this->request->getJSON(true);
        $role = $input['role'] ?? null;
        $authUser = $this->request->authUser;

        if (!in_array($role, (array)$authUser->roles, true)) {
            return $this->respondError("User does not hold the '{$role}' role", 400);
        }

        $newToken = $this->generateJwt([
            'user_id'     => $authUser->user_id,
            'uuid'        => $authUser->uuid,
            'email'       => $authUser->email,
            'name'        => $authUser->name,
            'roles'       => (array)$authUser->roles,
            'active_role' => $role
        ]);

        return $this->respondSuccess([
            'token'       => $newToken,
            'active_role' => $role
        ], "Active role switched to {$role}");
    }

    /**
     * Generate HS256 JWT
     */
    private function generateJwt(array $payload): string
    {
        $issuedAt = time();
        $expire = $issuedAt + (int)env('jwt.expire', 604800);
        $secret = env('jwt.secret', 'khelhub_super_secure_jwt_token_secret_pakistan_sports_2026_xyz');

        $tokenPayload = array_merge($payload, [
            'iat' => $issuedAt,
            'exp' => $expire,
            'iss' => env('jwt.issuer', 'https://khelhub.pk'),
            'aud' => env('jwt.audience', 'https://khelhub.pk')
        ]);

        return JWT::encode($tokenPayload, $secret, 'HS256');
    }
}
