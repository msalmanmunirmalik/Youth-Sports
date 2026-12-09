<?php

namespace App\Controllers\Api;

class StreamController extends BaseApiController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $streams = $db->table('livestreams')
            ->select('livestreams.*, sports.name as sport_name, users.name as organizer_name')
            ->join('sports', 'sports.id = livestreams.sport_id')
            ->join('users', 'users.id = livestreams.organizer_id')
            ->orderBy('livestreams.scheduled_start', 'DESC')
            ->get()->getResult();

        return $this->respondSuccess($streams);
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        $stream = $db->table('livestreams')
            ->select('livestreams.*, sports.name as sport_name')
            ->join('sports', 'sports.id = livestreams.sport_id')
            ->where('livestreams.id', $id)
            ->get()->getRow();

        if (!$stream) {
            return $this->respondError('Livestream not found', 404);
        }

        return $this->respondSuccess($stream);
    }

    public function updateScore($id = null)
    {
        $input = $this->request->getJSON(true);
        if (empty($input['current_score'])) {
            return $this->respondError('Score string required', 422);
        }

        $db = \Config\Database::connect();
        $db->table('livestreams')->where('id', $id)->update(['current_score' => $input['current_score']]);

        return $this->respondSuccess(null, 'Live score updated');
    }
}
