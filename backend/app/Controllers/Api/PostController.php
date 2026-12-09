<?php

namespace App\Controllers\Api;

class PostController extends BaseApiController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('posts')
            ->select('posts.*, users.name as author_name, users.city as author_city, user_profiles.avatar_url, sports.name as sport_name')
            ->join('users', 'users.id = posts.user_id')
            ->join('user_profiles', 'user_profiles.user_id = users.id', 'left')
            ->join('sports', 'sports.id = posts.sport_id', 'left')
            ->where('posts.is_approved', true);

        $city = $this->request->getGet('city');
        if (!empty($city)) {
            $builder->where('posts.city', $city);
        }

        $sport = $this->request->getGet('sport');
        if (!empty($sport)) {
            $builder->where('sports.slug', $sport);
        }

        $posts = $builder->orderBy('posts.created_at', 'DESC')->get()->getResult();
        return $this->respondSuccess($posts);
    }

    public function create()
    {
        $rules = [
            'content' => 'required|min_length[3]'
        ];

        if (!$this->validate($rules)) {
            return $this->respondError('Validation failed', 422, $this->validator->getErrors());
        }

        $input = $this->request->getJSON(true) ?? $this->request->getPost();
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        $uuid = 'post-' . bin2hex(random_bytes(6));
        $db->table('posts')->insert([
            'uuid'       => $uuid,
            'user_id'    => $authUser->user_id,
            'sport_id'   => $input['sport_id'] ?? null,
            'city'       => $input['city'] ?? $authUser->city ?? 'Lahore',
            'content'    => $input['content'],
            'post_type'  => $input['post_type'] ?? 'standard',
            'media_url'  => $input['media_url'] ?? null,
            'media_type' => !empty($input['media_url']) ? 'image' : 'none',
            'created_at' => date('Y-m-d H:i:s')
        ]);

        return $this->respondSuccess(['uuid' => $uuid], 'Post shared with community', 201);
    }

    public function toggleLike($id = null)
    {
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        $existing = $db->table('reactions')
            ->where('post_id', $id)
            ->where('user_id', $authUser->user_id)
            ->get()->getRow();

        if ($existing) {
            $db->table('reactions')->where('id', $existing->id)->delete();
            $db->table('posts')->where('id', $id)->decrement('likes_count');
            return $this->respondSuccess(['liked' => false]);
        } else {
            $db->table('reactions')->insert([
                'post_id' => $id,
                'user_id' => $authUser->user_id,
                'reaction_type' => 'like'
            ]);
            $db->table('posts')->where('id', $id)->increment('likes_count');
            return $this->respondSuccess(['liked' => true]);
        }
    }
}
