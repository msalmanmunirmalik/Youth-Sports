<?php

namespace Config;

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->setDefaultNamespace('App\Controllers');
$routes->setDefaultController('Home');
$routes->setDefaultMethod('index');
$routes->setTranslateURIDashes(false);
$routes->set404Override();
$routes->setAutoRoute(false);

// Allow OPTIONS preflight globally for CORS
$routes->options('(:any)', 'Api\BaseApiController::optionsHandler');

// API V1 ROUTE GROUP
$routes->group('api/v1', ['namespace' => 'App\Controllers\Api'], function ($routes) {

    // --- 1. PUBLIC & AUTH ROUTES ---
    $routes->post('auth/register', 'AuthController::register');
    $routes->post('auth/login', 'AuthController::login');
    $routes->post('auth/refresh', 'AuthController::refreshToken');
    $routes->get('sports', 'MatchController::getSports');
    $routes->get('cities', 'MatchController::getCities');

    // Authenticated Auth endpoints
    $routes->group('', ['filter' => 'jwt'], function ($routes) {
        $routes->get('auth/me', 'AuthController::me');
        $routes->put('auth/profile', 'AuthController::updateProfile');
        $routes->post('auth/switch-role', 'AuthController::switchActiveRole');
        $routes->post('auth/fcm-token', 'AuthController::updateFcmToken');
    });

    // --- 2. MATCHES & DISCOVERY ---
    $routes->get('matches', 'MatchController::index');
    $routes->get('matches/(:num)', 'MatchController::show/$1');

    $routes->group('matches', ['filter' => 'jwt'], function ($routes) {
        $routes->post('', 'MatchController::create');
        $routes->put('(:num)', 'MatchController::update/$1');
        $routes->delete('(:num)', 'MatchController::delete/$1');
        $routes->post('(:num)/join', 'MatchController::joinMatch/$1');
        $routes->post('(:num)/leave', 'MatchController::leaveMatch/$1');
        $routes->post('(:num)/results', 'MatchController::recordResult/$1');
        $routes->post('(:num)/participants/status', 'MatchController::updateParticipantStatus/$1');
    });

    // --- 3. TEAMS & CLUBS ---
    $routes->get('teams', 'TeamController::index');
    $routes->get('teams/(:num)', 'TeamController::show/$1');
    $routes->get('teams/(:num)/members', 'TeamController::getMembers/$1');

    $routes->group('teams', ['filter' => 'jwt'], function ($routes) {
        $routes->post('', 'TeamController::create');
        $routes->put('(:num)', 'TeamController::update/$1');
        $routes->post('(:num)/members', 'TeamController::addMember/$1');
        $routes->delete('(:num)/members/(:num)', 'TeamController::removeMember/$1/$2');
        $routes->post('(:num)/recruitment', 'TeamController::updateRecruitment/$1');
    });

    // --- 4. TOURNAMENTS ---
    $routes->get('tournaments', 'TournamentController::index');
    $routes->get('tournaments/(:num)', 'TournamentController::show/$1');
    $routes->get('tournaments/(:num)/fixtures', 'TournamentController::fixtures/$1');
    $routes->get('tournaments/(:num)/standings', 'TournamentController::standings/$1');

    $routes->group('tournaments', ['filter' => 'jwt'], function ($routes) {
        $routes->post('', 'TournamentController::create');
        $routes->put('(:num)', 'TournamentController::update/$1');
        $routes->post('(:num)/register', 'TournamentController::registerTeam/$1');
        $routes->post('(:num)/fixtures', 'TournamentController::generateFixtures/$1');
        $routes->put('fixtures/(:num)/score', 'TournamentController::updateScore/$1');
        $routes->post('(:num)/announce-winner', 'TournamentController::announceWinner/$1');
    });

    // --- 5. LIVESTREAMS & WATCH SECTION ---
    $routes->get('streams', 'StreamController::index');
    $routes->get('streams/(:num)', 'StreamController::show/$1');

    $routes->group('streams', ['filter' => 'jwt'], function ($routes) {
        $routes->post('', 'StreamController::create');
        $routes->put('(:num)/score', 'StreamController::updateScore/$1');
        $routes->put('(:num)/status', 'StreamController::updateStatus/$1');
        $routes->post('(:num)/comments', 'StreamController::addComment/$1');
    });

    // --- 6. SPORTS FACILITIES & OPENSTREETMAP ---
    $routes->get('facilities', 'FacilityController::index');
    $routes->get('facilities/(:num)', 'FacilityController::show/$1');

    $routes->group('facilities', ['filter' => 'jwt'], function ($routes) {
        $routes->post('', 'FacilityController::create');
        $routes->put('(:num)', 'FacilityController::update/$1');
        $routes->post('(:num)/book', 'FacilityController::bookSlot/$1');
        $routes->get('my/bookings', 'FacilityController::myBookings');
        $routes->put('bookings/(:num)/status', 'FacilityController::updateBookingStatus/$1');
    });

    // --- 7. SPORTS MARKETPLACE ---
    $routes->get('marketplace', 'MarketplaceController::index');
    $routes->get('marketplace/(:num)', 'MarketplaceController::show/$1');

    $routes->group('marketplace', ['filter' => 'jwt'], function ($routes) {
        $routes->post('', 'MarketplaceController::create');
        $routes->put('(:num)', 'MarketplaceController::update/$1');
        $routes->delete('(:num)', 'MarketplaceController::delete/$1');
        $routes->post('(:num)/inquire', 'MarketplaceController::submitInquiry/$1');
    });

    // --- 8. PATHWAYS (scholarships, admissions, sponsorships) ---
    $routes->get('pathways', 'PathwayController::index');
    $routes->group('pathways', ['filter' => 'jwt'], function ($routes) {
        $routes->post('', 'PathwayController::create');
        $routes->post('requests', 'PathwayController::requestAssessment');
        $routes->post('requests/(:num)/pay', 'PathwayController::pay/$1');
        $routes->post('requests/(:num)/shortlist', 'PathwayController::shortlist/$1');
    });

    // --- 9. COMMUNITY & SOCIAL NETWORK ---
    $routes->get('posts', 'PostController::index');
    $routes->get('posts/(:num)', 'PostController::show/$1');

    $routes->group('posts', ['filter' => 'jwt'], function ($routes) {
        $routes->post('', 'PostController::create');
        $routes->delete('(:num)', 'PostController::delete/$1');
        $routes->post('(:num)/like', 'PostController::toggleLike/$1');
        $routes->post('(:num)/comments', 'PostController::addComment/$1');
        $routes->post('follow/(:num)', 'PostController::toggleFollow/$1');
    });

    // --- 10. USER & ORGANIZATION DASHBOARDS ---
    $routes->group('dashboard', ['filter' => 'jwt'], function ($routes) {
        $routes->get('summary', 'DashboardController::getSummary');
        $routes->get('my-matches', 'DashboardController::myMatches');
        $routes->get('my-teams', 'DashboardController::myTeams');
        $routes->get('notifications', 'DashboardController::getNotifications');
        $routes->put('notifications/(:num)/read', 'DashboardController::markNotificationRead/$1');
        $routes->get('organization/(:segment)', 'DashboardController::getOrgDashboard/$1');
    });

    // --- 11. SYSTEM ADMINISTRATION PANEL ---
    $routes->group('admin', ['filter' => ['jwt', 'admin']], function ($routes) {
        $routes->get('analytics', 'AdminController::getAnalytics');
        $routes->get('users', 'AdminController::getUsers');
        $routes->put('users/(:num)/status', 'AdminController::updateUserStatus/$1');
        $routes->put('users/(:num)/role', 'AdminController::assignUserRole/$1');
        $routes->get('reports', 'AdminController::getReports');
        $routes->put('reports/(:num)/resolve', 'AdminController::resolveReport/$1');
        $routes->get('audit-logs', 'AdminController::getAuditLogs');
    });
});
