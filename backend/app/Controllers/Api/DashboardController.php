<?php

namespace App\Controllers\Api;

class DashboardController extends BaseApiController
{
    /**
     * User dashboard summary adapting to active role
     */
    public function getSummary()
    {
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        // 1. Upcoming matches for user
        $upcomingMatches = $db->table('match_participants')
            ->select('matches.*, sports.name as sport_name')
            ->join('matches', 'matches.id = match_participants.match_id')
            ->join('sports', 'sports.id = matches.sport_id')
            ->where('match_participants.user_id', $authUser->user_id)
            ->where('matches.status', 'upcoming')
            ->orderBy('matches.start_time', 'ASC')
            ->limit(5)
            ->get()->getResult();

        // 2. My teams
        $myTeams = $db->table('team_members')
            ->select('teams.*, team_members.role as player_role, sports.name as sport_name')
            ->join('teams', 'teams.id = team_members.team_id')
            ->join('sports', 'sports.id = teams.sport_id')
            ->where('team_members.user_id', $authUser->user_id)
            ->get()->getResult();

        // 3. Recommended matches near user
        $recommendedMatches = $db->table('matches')
            ->select('matches.*, sports.name as sport_name')
            ->join('sports', 'sports.id = matches.sport_id')
            ->where('matches.status', 'upcoming')
            ->where('matches.city', $authUser->city ?? 'Lahore')
            ->orderBy('matches.start_time', 'ASC')
            ->limit(4)
            ->get()->getResult();

        // 4. Notifications
        $notifications = $db->table('notifications')
            ->where('user_id', $authUser->user_id)
            ->orderBy('created_at', 'DESC')
            ->limit(10)
            ->get()->getResult();

        // 5. Player statistics summary
        $stats = $db->table('player_statistics')
            ->where('user_id', $authUser->user_id)
            ->get()->getRow();

        return $this->respondSuccess([
            'user'                => $authUser,
            'upcoming_matches'    => $upcomingMatches,
            'my_teams'            => $myTeams,
            'recommended_matches' => $recommendedMatches,
            'notifications'       => $notifications,
            'stats'               => $stats
        ]);
    }

    /**
     * Role-specific Organization Dashboards (Team Manager, Tournament Organizer, Academy, Facility Owner, Business)
     */
    public function getOrgDashboard($role = 'team_manager')
    {
        $authUser = $this->request->authUser;
        $db = \Config\Database::connect();

        switch ($role) {
            case 'team_manager':
                $teams = $db->table('teams')->where('manager_id', $authUser->user_id)->get()->getResult();
                return $this->respondSuccess(['managed_teams' => $teams]);

            case 'tournament_organizer':
                $tournaments = $db->table('tournaments')->where('organizer_id', $authUser->user_id)->get()->getResult();
                return $this->respondSuccess(['organized_tournaments' => $tournaments]);

            case 'facility_owner':
                $facilities = $db->table('facilities')->where('owner_id', $authUser->user_id)->get()->getResult();
                $facilityIds = array_map(fn($f) => $f->id, $facilities);
                $bookings = [];
                if (!empty($facilityIds)) {
                    $bookings = $db->table('bookings')
                        ->select('bookings.*, facilities.name as facility_name, users.name as customer_name')
                        ->join('facilities', 'facilities.id = bookings.facility_id')
                        ->join('users', 'users.id = bookings.user_id')
                        ->whereIn('bookings.facility_id', $facilityIds)
                        ->orderBy('bookings.created_at', 'DESC')
                        ->get()->getResult();
                }
                return $this->respondSuccess(['facilities' => $facilities, 'bookings' => $bookings]);

            case 'business':
                $listings = $db->table('marketplace_listings')->where('seller_id', $authUser->user_id)->get()->getResult();
                return $this->respondSuccess(['listings' => $listings]);

            default:
                return $this->respondSuccess(['role' => $role, 'metrics' => []]);
        }
    }
}
