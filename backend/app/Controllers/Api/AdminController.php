<?php

namespace App\Controllers\Api;

class AdminController extends BaseApiController
{
    /**
     * Platform KPIs and Analytics
     */
    public function getAnalytics()
    {
        $db = \Config\Database::connect();

        $totalUsers = $db->table('users')->countAll();
        $totalMatches = $db->table('matches')->countAll();
        $totalTournaments = $db->table('tournaments')->countAll();
        $totalTeams = $db->table('teams')->countAll();
        $totalFacilities = $db->table('facilities')->countAll();
        $totalListings = $db->table('marketplace_listings')->countAll();

        // City distribution
        $cityStats = $db->table('users')
            ->select('city, count(*) as count')
            ->groupBy('city')
            ->orderBy('count', 'DESC')
            ->limit(5)
            ->get()->getResult();

        // Sport distribution
        $sportStats = $db->table('matches')
            ->select('sports.name as sport_name, count(*) as count')
            ->join('sports', 'sports.id = matches.sport_id')
            ->groupBy('matches.sport_id')
            ->get()->getResult();

        return $this->respondSuccess([
            'overview' => [
                'total_users'       => $totalUsers,
                'total_matches'     => $totalMatches,
                'total_tournaments' => $totalTournaments,
                'total_teams'       => $totalTeams,
                'total_facilities'  => $totalFacilities,
                'total_listings'    => $totalListings
            ],
            'charts' => [
                'users_by_city'    => $cityStats,
                'matches_by_sport' => $sportStats
            ]
        ]);
    }

    /**
     * User administration table
     */
    public function getUsers()
    {
        $db = \Config\Database::connect();
        $users = $db->table('users')
            ->select('users.id, users.uuid, users.name, users.email, users.phone, users.city, users.status, users.is_verified, users.created_at')
            ->orderBy('users.created_at', 'DESC')
            ->limit(50)
            ->get()->getResult();

        return $this->respondSuccess($users);
    }

    /**
     * Update user account status (active / suspended)
     */
    public function updateUserStatus($id = null)
    {
        $input = $this->request->getJSON(true);
        $status = $input['status'] ?? 'active';

        $db = \Config\Database::connect();
        $db->table('users')->where('id', $id)->update(['status' => $status]);

        return $this->respondSuccess(null, "User status updated to {$status}");
    }

    /**
     * Reported content queue
     */
    public function getReports()
    {
        $db = \Config\Database::connect();
        $reports = $db->table('reports')
            ->select('reports.*, users.name as reporter_name')
            ->join('users', 'users.id = reports.reporter_id')
            ->orderBy('reports.created_at', 'DESC')
            ->get()->getResult();

        return $this->respondSuccess($reports);
    }
}
