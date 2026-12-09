-- ========================================================================
-- KhelHub - Pakistan's Sports Community & Operating System
-- Normalized MySQL Database Schema (CodeIgniter 4 Compatible)
-- Engine: InnoDB | Character Set: utf8mb4 | Collation: utf8mb4_unicode_ci
-- ========================================================================

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS reports;
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS marketplace_listings;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS facilities;
DROP TABLE IF EXISTS livestreams;
DROP TABLE IF EXISTS media;
DROP TABLE IF EXISTS followers;
DROP TABLE IF EXISTS reactions;
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS player_statistics;
DROP TABLE IF EXISTS standings;
DROP TABLE IF EXISTS fixtures;
DROP TABLE IF EXISTS tournament_registrations;
DROP TABLE IF EXISTS tournaments;
DROP TABLE IF EXISTS match_results;
DROP TABLE IF EXISTS match_participants;
DROP TABLE IF EXISTS matches;
DROP TABLE IF EXISTS team_members;
DROP TABLE IF EXISTS teams;
DROP TABLE IF EXISTS player_sports;
DROP TABLE IF EXISTS sports;
DROP TABLE IF EXISTS user_profiles;
DROP TABLE IF EXISTS role_permissions;
DROP TABLE IF EXISTS permissions;
DROP TABLE IF EXISTS user_roles;
DROP TABLE IF EXISTS roles;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. USERS TABLE
CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(191) NOT NULL UNIQUE,
    phone VARCHAR(30) NULL,
    password_hash VARCHAR(255) NOT NULL,
    status ENUM('active', 'inactive', 'suspended', 'pending') DEFAULT 'active',
    is_verified BOOLEAN DEFAULT FALSE,
    city VARCHAR(80) NOT NULL DEFAULT 'Lahore',
    province VARCHAR(80) NOT NULL DEFAULT 'Punjab',
    language VARCHAR(10) DEFAULT 'en',
    last_login_at DATETIME NULL,
    fcm_token VARCHAR(255) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,
    INDEX idx_user_city (city),
    INDEX idx_user_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. ROLES TABLE
CREATE TABLE roles (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    display_name VARCHAR(100) NOT NULL,
    description TEXT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. USER_ROLES (Multi-role support: Player, Team Manager, Tournament Organizer, Coach, Academy, Facility Owner, Content Creator, Sports Business, Admin)
CREATE TABLE user_roles (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    role_id INT UNSIGNED NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    UNIQUE KEY uq_user_role (user_id, role_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. PERMISSIONS
CREATE TABLE permissions (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(100) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    module VARCHAR(50) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. ROLE_PERMISSIONS
CREATE TABLE role_permissions (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    role_id INT UNSIGNED NOT NULL,
    permission_id INT UNSIGNED NOT NULL,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE,
    UNIQUE KEY uq_role_permission (role_id, permission_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. USER_PROFILES (Athletic and public info)
CREATE TABLE user_profiles (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL UNIQUE,
    bio TEXT NULL,
    avatar_url VARCHAR(255) NULL,
    cover_url VARCHAR(255) NULL,
    gender ENUM('male', 'female', 'other') DEFAULT 'male',
    date_of_birth DATE NULL,
    skill_level ENUM('beginner', 'intermediate', 'advanced', 'semi-pro', 'pro') DEFAULT 'intermediate',
    primary_sport VARCHAR(50) DEFAULT 'Cricket',
    playing_position VARCHAR(80) NULL,
    batting_style VARCHAR(50) NULL,
    bowling_style VARCHAR(50) NULL,
    preferred_foot VARCHAR(20) NULL,
    is_available_for_matches BOOLEAN DEFAULT TRUE,
    preferred_days VARCHAR(100) DEFAULT 'Weekends, Evenings',
    instagram_handle VARCHAR(100) NULL,
    youtube_handle VARCHAR(100) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. SPORTS TABLE
CREATE TABLE sports (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(60) NOT NULL UNIQUE,
    name VARCHAR(80) NOT NULL,
    name_ur VARCHAR(100) NULL,
    icon VARCHAR(60) NOT NULL,
    category ENUM('team', 'individual', 'racquet', 'combat', 'esports') DEFAULT 'team',
    min_players INT UNSIGNED DEFAULT 2,
    max_players INT UNSIGNED DEFAULT 22,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. PLAYER_SPORTS
CREATE TABLE player_sports (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    sport_id INT UNSIGNED NOT NULL,
    skill_level ENUM('beginner', 'intermediate', 'advanced', 'semi-pro', 'pro') DEFAULT 'intermediate',
    position VARCHAR(60) NULL,
    is_primary BOOLEAN DEFAULT FALSE,
    years_experience INT UNSIGNED DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE CASCADE,
    UNIQUE KEY uq_player_sport (user_id, sport_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. TEAMS TABLE
CREATE TABLE teams (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(140) NOT NULL UNIQUE,
    manager_id INT UNSIGNED NOT NULL,
    sport_id INT UNSIGNED NOT NULL,
    city VARCHAR(80) NOT NULL,
    logo_url VARCHAR(255) NULL,
    cover_url VARCHAR(255) NULL,
    description TEXT NULL,
    recruitment_status ENUM('open', 'closed', 'by_trial') DEFAULT 'open',
    recruitment_notes VARCHAR(255) NULL,
    founded_year YEAR NULL,
    home_ground VARCHAR(150) NULL,
    verified BOOLEAN DEFAULT FALSE,
    matches_played INT UNSIGNED DEFAULT 0,
    matches_won INT UNSIGNED DEFAULT 0,
    matches_lost INT UNSIGNED DEFAULT 0,
    matches_tied INT UNSIGNED DEFAULT 0,
    win_rate DECIMAL(5,2) DEFAULT 0.00,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE RESTRICT,
    INDEX idx_team_city (city),
    INDEX idx_team_sport (sport_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. TEAM_MEMBERS
CREATE TABLE team_members (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    team_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    role ENUM('captain', 'vice_captain', 'player', 'coach', 'substitute') DEFAULT 'player',
    position VARCHAR(60) NULL,
    jersey_number INT UNSIGNED NULL,
    status ENUM('active', 'inactive', 'invited', 'requested') DEFAULT 'active',
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uq_team_member (team_id, user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. MATCHES TABLE
CREATE TABLE matches (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    title VARCHAR(180) NOT NULL,
    sport_id INT UNSIGNED NOT NULL,
    creator_id INT UNSIGNED NOT NULL,
    match_type ENUM('friendly', 'competitive', 'league', 'tournament', 'practice') DEFAULT 'friendly',
    match_format VARCHAR(60) NOT NULL DEFAULT 'T20 Tapeball', -- e.g. T20, 7v7 Futsal, Singles, 11-a-side
    visibility ENUM('public', 'private', 'invite_only') DEFAULT 'public',
    status ENUM('upcoming', 'live', 'completed', 'cancelled') DEFAULT 'upcoming',
    city VARCHAR(80) NOT NULL,
    venue_name VARCHAR(150) NOT NULL,
    venue_address VARCHAR(255) NULL,
    latitude DECIMAL(10, 8) NULL,
    longitude DECIMAL(11, 8) NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NULL,
    required_players INT UNSIGNED DEFAULT 14,
    confirmed_players INT UNSIGNED DEFAULT 1,
    skill_level ENUM('all', 'beginner', 'intermediate', 'advanced', 'competitive') DEFAULT 'all',
    fee_per_player DECIMAL(10, 2) DEFAULT 0.00,
    rules_notes TEXT NULL,
    livestream_url VARCHAR(255) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE RESTRICT,
    FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_match_city (city),
    INDEX idx_match_sport (sport_id),
    INDEX idx_match_start_time (start_time),
    INDEX idx_match_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. MATCH_PARTICIPANTS
CREATE TABLE match_participants (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    match_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    team_side ENUM('side_a', 'side_b', 'unassigned') DEFAULT 'unassigned',
    role ENUM('captain', 'player', 'substitute', 'umpire', 'scorer') DEFAULT 'player',
    status ENUM('registered', 'confirmed', 'declined', 'waitlist') DEFAULT 'confirmed',
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uq_match_participant (match_id, user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. MATCH_RESULTS
CREATE TABLE match_results (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    match_id INT UNSIGNED NOT NULL UNIQUE,
    winner_team_id INT UNSIGNED NULL,
    winner_side ENUM('side_a', 'side_b', 'draw', 'abandoned') NULL,
    score_side_a VARCHAR(100) NOT NULL, -- e.g. "178/6 (20.0)" or "3"
    score_side_b VARCHAR(100) NOT NULL, -- e.g. "165/9 (20.0)" or "2"
    result_summary VARCHAR(255) NOT NULL, -- e.g. "Lahore Badshahs won by 13 runs"
    player_of_the_match_id INT UNSIGNED NULL,
    highlights_url VARCHAR(255) NULL,
    verified_by_organizer BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE,
    FOREIGN KEY (winner_team_id) REFERENCES teams(id) ON DELETE SET NULL,
    FOREIGN KEY (player_of_the_match_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. TOURNAMENTS TABLE
CREATE TABLE tournaments (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    title VARCHAR(180) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    organizer_id INT UNSIGNED NOT NULL,
    sport_id INT UNSIGNED NOT NULL,
    format ENUM('knockout', 'round_robin', 'group_stage', 'league') DEFAULT 'group_stage',
    city VARCHAR(80) NOT NULL,
    venue VARCHAR(180) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    registration_deadline DATE NOT NULL,
    max_teams INT UNSIGNED DEFAULT 16,
    registered_teams_count INT UNSIGNED DEFAULT 0,
    entry_fee DECIMAL(10, 2) DEFAULT 0.00,
    prize_pool DECIMAL(10, 2) DEFAULT 0.00,
    banner_url VARCHAR(255) NULL,
    rules_text TEXT NULL,
    sponsors_json JSON NULL,
    status ENUM('registration_open', 'ongoing', 'completed', 'cancelled') DEFAULT 'registration_open',
    winner_team_id INT UNSIGNED NULL,
    runner_up_team_id INT UNSIGNED NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (organizer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE RESTRICT,
    FOREIGN KEY (winner_team_id) REFERENCES teams(id) ON DELETE SET NULL,
    FOREIGN KEY (runner_up_team_id) REFERENCES teams(id) ON DELETE SET NULL,
    INDEX idx_tournament_status (status),
    INDEX idx_tournament_city (city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. TOURNAMENT_REGISTRATIONS
CREATE TABLE tournament_registrations (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tournament_id INT UNSIGNED NOT NULL,
    team_id INT UNSIGNED NOT NULL,
    status ENUM('pending', 'approved', 'rejected', 'withdrawn') DEFAULT 'pending',
    payment_status ENUM('pending', 'paid', 'waived') DEFAULT 'paid',
    registered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
    UNIQUE KEY uq_tourn_reg (tournament_id, team_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. FIXTURES TABLE
CREATE TABLE fixtures (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tournament_id INT UNSIGNED NOT NULL,
    match_id INT UNSIGNED NULL,
    round_name VARCHAR(60) NOT NULL DEFAULT 'Group Match', -- Group Stage, Quarter Final, Semi Final, Final
    group_name VARCHAR(20) NULL, -- Group A, Group B
    team_a_id INT UNSIGNED NOT NULL,
    team_b_id INT UNSIGNED NOT NULL,
    scheduled_at DATETIME NOT NULL,
    venue VARCHAR(150) NOT NULL,
    score_a VARCHAR(60) NULL,
    score_b VARCHAR(60) NULL,
    winner_team_id INT UNSIGNED NULL,
    status ENUM('scheduled', 'live', 'completed', 'postponed') DEFAULT 'scheduled',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
    FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE SET NULL,
    FOREIGN KEY (team_a_id) REFERENCES teams(id) ON DELETE RESTRICT,
    FOREIGN KEY (team_b_id) REFERENCES teams(id) ON DELETE RESTRICT,
    FOREIGN KEY (winner_team_id) REFERENCES teams(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 17. STANDINGS TABLE
CREATE TABLE standings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tournament_id INT UNSIGNED NOT NULL,
    team_id INT UNSIGNED NOT NULL,
    group_name VARCHAR(20) DEFAULT 'A',
    played INT UNSIGNED DEFAULT 0,
    won INT UNSIGNED DEFAULT 0,
    lost INT UNSIGNED DEFAULT 0,
    tied INT UNSIGNED DEFAULT 0,
    points INT UNSIGNED DEFAULT 0,
    net_run_rate_or_gd DECIMAL(6, 3) DEFAULT 0.000,
    position INT UNSIGNED DEFAULT 1,
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
    UNIQUE KEY uq_standing_team (tournament_id, team_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 18. PLAYER_STATISTICS TABLE
CREATE TABLE player_statistics (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    sport_id INT UNSIGNED NOT NULL,
    matches_played INT UNSIGNED DEFAULT 0,
    wins INT UNSIGNED DEFAULT 0,
    potm_awards INT UNSIGNED DEFAULT 0, -- Player of the match
    cricket_runs INT UNSIGNED DEFAULT 0,
    cricket_highest_score INT UNSIGNED DEFAULT 0,
    cricket_wickets INT UNSIGNED DEFAULT 0,
    cricket_best_bowling VARCHAR(20) DEFAULT '0/0',
    football_goals INT UNSIGNED DEFAULT 0,
    football_assists INT UNSIGNED DEFAULT 0,
    badminton_games_won INT UNSIGNED DEFAULT 0,
    tennis_sets_won INT UNSIGNED DEFAULT 0,
    mvp_points INT UNSIGNED DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE CASCADE,
    UNIQUE KEY uq_player_sport_stat (user_id, sport_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 19. POSTS TABLE (Social network)
CREATE TABLE posts (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    user_id INT UNSIGNED NOT NULL,
    sport_id INT UNSIGNED NULL,
    city VARCHAR(80) NULL,
    content TEXT NOT NULL,
    post_type ENUM('standard', 'highlight', 'announcement', 'match_result', 'recruitment') DEFAULT 'standard',
    media_url VARCHAR(255) NULL,
    media_type ENUM('image', 'video', 'youtube', 'none') DEFAULT 'none',
    likes_count INT UNSIGNED DEFAULT 0,
    comments_count INT UNSIGNED DEFAULT 0,
    shares_count INT UNSIGNED DEFAULT 0,
    is_pinned BOOLEAN DEFAULT FALSE,
    is_approved BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE SET NULL,
    INDEX idx_post_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 20. COMMENTS TABLE
CREATE TABLE comments (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    post_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    parent_id INT UNSIGNED NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 21. REACTIONS TABLE
CREATE TABLE reactions (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    post_id INT UNSIGNED NOT NULL,
    reaction_type ENUM('like', 'cheer', 'fire', 'mvp') DEFAULT 'like',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    UNIQUE KEY uq_user_post_reaction (user_id, post_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 22. FOLLOWERS TABLE
CREATE TABLE followers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    follower_id INT UNSIGNED NOT NULL,
    following_id INT UNSIGNED NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (follower_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (following_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uq_follower_following (follower_id, following_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 23. MEDIA TABLE
CREATE TABLE media (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    file_type ENUM('image', 'video', 'document') DEFAULT 'image',
    file_size INT UNSIGNED NOT NULL, -- in bytes
    dimensions VARCHAR(30) NULL,
    title VARCHAR(150) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 24. LIVESTREAMS TABLE (Watch section & YouTube integration)
CREATE TABLE livestreams (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    title VARCHAR(180) NOT NULL,
    sport_id INT UNSIGNED NOT NULL,
    match_id INT UNSIGNED NULL,
    tournament_id INT UNSIGNED NULL,
    organizer_id INT UNSIGNED NOT NULL,
    youtube_video_id VARCHAR(50) NOT NULL,
    stream_status ENUM('live', 'upcoming', 'ended') DEFAULT 'upcoming',
    scheduled_start DATETIME NOT NULL,
    viewers_count INT UNSIGNED DEFAULT 0,
    current_score VARCHAR(100) NULL,
    channel_name VARCHAR(100) NOT NULL,
    thumbnail_url VARCHAR(255) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE RESTRICT,
    FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE SET NULL,
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE SET NULL,
    FOREIGN KEY (organizer_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 25. FACILITIES TABLE (OpenStreetMap integration)
CREATE TABLE facilities (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    owner_id INT UNSIGNED NOT NULL,
    name VARCHAR(150) NOT NULL,
    facility_type ENUM('cricket_ground', 'football_turf', 'badminton_court', 'tennis_court', 'basketball_court', 'indoor_complex', 'training_academy') DEFAULT 'cricket_ground',
    city VARCHAR(80) NOT NULL,
    address VARCHAR(255) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    phone VARCHAR(40) NOT NULL,
    email VARCHAR(120) NULL,
    hourly_rate DECIMAL(10, 2) NOT NULL DEFAULT 2500.00,
    rating DECIMAL(3, 2) DEFAULT 4.80,
    reviews_count INT UNSIGNED DEFAULT 18,
    opening_time TIME DEFAULT '07:00:00',
    closing_time TIME DEFAULT '23:30:00',
    amenities JSON NULL, -- e.g. ["Floodlights", "Parking", "Dressing Rooms", "Cafeteria"]
    image_url VARCHAR(255) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_facility_city (city),
    INDEX idx_facility_type (facility_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 26. BOOKINGS TABLE
CREATE TABLE bookings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    facility_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    booking_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'rejected', 'completed', 'cancelled') DEFAULT 'pending',
    customer_notes TEXT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 27. MARKETPLACE_LISTINGS (Products, Services, Opportunities)
CREATE TABLE marketplace_listings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    seller_id INT UNSIGNED NOT NULL,
    category ENUM('products', 'services', 'opportunities') NOT NULL,
    subcategory VARCHAR(80) NOT NULL, -- e.g. "Equipment", "Coaching", "Trials"
    sport_id INT UNSIGNED NULL,
    title VARCHAR(180) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    city VARCHAR(80) NOT NULL,
    contact_phone VARCHAR(40) NOT NULL,
    contact_whatsapp VARCHAR(40) NULL,
    image_url VARCHAR(255) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    inquiries_count INT UNSIGNED DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE SET NULL,
    INDEX idx_market_category (category),
    INDEX idx_market_city (city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 28. MESSAGES TABLE
CREATE TABLE messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    sender_id INT UNSIGNED NOT NULL,
    receiver_id INT UNSIGNED NOT NULL,
    message_text TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_message_pair (sender_id, receiver_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 29. NOTIFICATIONS TABLE (FCM bridge)
CREATE TABLE notifications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    title VARCHAR(150) NOT NULL,
    body TEXT NOT NULL,
    type VARCHAR(50) NOT NULL DEFAULT 'match_invite', -- match_invite, tournament_alert, social_like, booking_confirmed
    action_url VARCHAR(255) NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_notif_user (user_id, is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 30. REPORTS TABLE (Content & User moderation)
CREATE TABLE reports (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    reporter_id INT UNSIGNED NOT NULL,
    reported_entity_type ENUM('post', 'comment', 'user', 'team', 'match', 'listing') NOT NULL,
    reported_entity_id INT UNSIGNED NOT NULL,
    reason VARCHAR(100) NOT NULL,
    details TEXT NULL,
    status ENUM('pending', 'reviewed', 'dismissed', 'actioned') DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 31. AUDIT_LOGS TABLE
CREATE TABLE audit_logs (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NULL,
    action VARCHAR(100) NOT NULL,
    ip_address VARCHAR(45) NULL,
    user_agent VARCHAR(255) NULL,
    payload_json JSON NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 32. PATHWAY PARTNERS (universities, sports bodies, sponsors)
CREATE TABLE pathway_partners (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    user_id INT UNSIGNED NOT NULL,
    name VARCHAR(160) NOT NULL,
    kind ENUM('University', 'Sports body', 'Sponsor') NOT NULL,
    city VARCHAR(80) NOT NULL,
    offers TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 33. PATHWAYS (scholarships, admissions, sponsorships, brand work, trials)
CREATE TABLE pathways (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    partner_id INT UNSIGNED NULL,
    posted_by INT UNSIGNED NOT NULL,
    type ENUM('scholarship', 'admission', 'sponsorship', 'brand', 'trial') NOT NULL,
    title VARCHAR(180) NOT NULL,
    city VARCHAR(80) NOT NULL,
    country VARCHAR(80) NOT NULL DEFAULT 'Pakistan',
    sport VARCHAR(80) NOT NULL,
    min_level VARCHAR(40) NULL,
    study_json JSON NULL,
    offer TEXT NOT NULL,
    deadline VARCHAR(40) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (partner_id) REFERENCES pathway_partners(id) ON DELETE SET NULL,
    FOREIGN KEY (posted_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 34. PATHWAY ASSESSMENTS
CREATE TABLE pathway_requests (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    athlete_id INT UNSIGNED NOT NULL,
    note TEXT NULL,
    fee DECIMAL(10, 2) NOT NULL,
    status ENUM('awaiting_payment', 'paid', 'answered') NOT NULL DEFAULT 'awaiting_payment',
    file_json JSON NOT NULL,
    shortlist_json JSON NULL,
    advisor_id INT UNSIGNED NULL,
    advisor_note TEXT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    answered_at DATETIME NULL,
    FOREIGN KEY (athlete_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (advisor_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 35. PATHWAY PAYMENTS (the assessment fee, kept as a receipt)
CREATE TABLE pathway_payments (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    request_id INT UNSIGNED NOT NULL,
    athlete_id INT UNSIGNED NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    reference VARCHAR(40) NOT NULL UNIQUE,
    paid_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES pathway_requests(id) ON DELETE CASCADE,
    FOREIGN KEY (athlete_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
