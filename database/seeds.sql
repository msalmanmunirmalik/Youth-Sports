-- ========================================================================
-- KhelHub - Pakistan's Sports Community & Operating System
-- Realistic Pakistani Sports Sample Data (Seeds)
-- ========================================================================

-- ROLES
INSERT INTO roles (id, name, display_name, description) VALUES
(1, 'player', 'Player / Athlete', 'Active grassroots and semi-pro sports player'),
(2, 'team_manager', 'Team Manager / Captain', 'Manages team roster, match fixtures and team profile'),
(3, 'tournament_organizer', 'Tournament Organizer', 'Creates and operates tournaments, fixtures, points table'),
(4, 'coach', 'Sports Coach / Trainer', 'Certified coach offering specialized training and skill development'),
(5, 'academy', 'Sports Academy', 'Institution offering sports development courses and trials'),
(6, 'facility_owner', 'Facility Owner', 'Owner or manager of sports grounds, turfs and indoor arenas'),
(7, 'content_creator', 'Content Creator / Journalist', 'Sports streamer, highlight creator, and sports analyst'),
(8, 'business', 'Sports Business / Merchant', 'Equipment vendor, apparel manufacturer, and service provider'),
(9, 'admin', 'System Administrator', 'Full platform moderation and administrative authority');

-- SPORTS
INSERT INTO sports (id, slug, name, name_ur, icon, category, min_players, max_players) VALUES
(1, 'cricket', 'Cricket', 'کرکٹ', 'TrophyOutlined', 'team', 11, 22),
(2, 'football', 'Football / Futsal', 'فٹبال / فٹسل', 'AimOutlined', 'team', 5, 22),
(3, 'badminton', 'Badminton', 'بیڈمنٹن', 'ThunderboltOutlined', 'racquet', 2, 4),
(4, 'tennis', 'Tennis / Padel', 'ٹینس / پیڈل', 'FireOutlined', 'racquet', 2, 4),
(5, 'basketball', 'Basketball', 'باسکٹ بال', 'DribbbleOutlined', 'team', 3, 10),
(6, 'table-tennis', 'Table Tennis', 'ٹیبل ٹینس', 'SwapOutlined', 'racquet', 2, 4),
(7, 'squash', 'Squash', 'سکواش', 'RocketOutlined', 'racquet', 2, 2),
(8, 'volleyball', 'Volleyball', 'والی بال', 'TeamOutlined', 'team', 6, 12);

-- USERS (Passwords hashed using password_hash('KhelHub2026!', PASSWORD_BCRYPT))
INSERT INTO users (id, uuid, name, email, phone, password_hash, status, is_verified, city, province) VALUES
(1, 'usr-1001', 'Hamza Tariq', 'hamza.tariq@khelhub.pk', '+92 300 4567891', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Lahore', 'Punjab'),
(2, 'usr-1002', 'Babar Ali Khan', 'babar.ali@khelhub.pk', '+92 321 9876543', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Karachi', 'Sindh'),
(3, 'usr-1003', 'Zainab Fatima', 'zainab.fatima@khelhub.pk', '+92 333 1122334', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Islamabad', 'Federal'),
(4, 'usr-1004', 'Shaheen Malik', 'shaheen.malik@khelhub.pk', '+92 301 5566778', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Rawalpindi', 'Punjab'),
(5, 'usr-1005', 'Umer Farooq', 'umer.farooq@khelhub.pk', '+92 302 9988776', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Faisalabad', 'Punjab'),
(6, 'usr-1006', 'DHA Sports Complex Lahore', 'management@dhasports.pk', '+92 42 35742200', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Lahore', 'Punjab'),
(7, 'usr-1007', 'Pakistan Grassroots League', 'info@pgl.pk', '+92 51 2890123', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Islamabad', 'Federal'),
(8, 'usr-1008', 'Sialkot Sports Gear Co.', 'sales@sialkotsportsgear.com', '+92 52 4589001', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Sialkot', 'Punjab'),
(9, 'usr-1009', 'KhelHub Super Admin', 'admin@khelhub.pk', '+92 300 0000000', '$2y$10$wK1hF9xQ6rG4uJ2kL8n0e.aB9cD8eF7gH6iJ5kL4m3n2o1p0q9r8s', 'active', TRUE, 'Lahore', 'Punjab');

-- USER ROLES (Multi-role demo)
INSERT INTO user_roles (user_id, role_id, is_primary) VALUES
(1, 1, TRUE),  -- Hamza: Player
(1, 2, FALSE), -- Hamza: also Team Manager
(2, 1, TRUE),  -- Babar: Player
(3, 1, TRUE),  -- Zainab: Player (Badminton)
(3, 4, FALSE), -- Zainab: also Coach
(4, 1, TRUE),  -- Shaheen: Player (Cricket Fast Bowler)
(5, 2, TRUE),  -- Umer: Team Manager
(6, 6, TRUE),  -- DHA Complex: Facility Owner
(7, 3, TRUE),  -- PGL: Tournament Organizer
(8, 8, TRUE),  -- Sialkot Gear: Sports Business
(9, 9, TRUE);  -- Super Admin

-- USER PROFILES
INSERT INTO user_profiles (user_id, bio, avatar_url, cover_url, gender, skill_level, primary_sport, playing_position, batting_style, bowling_style, is_available_for_matches, preferred_days) VALUES
(1, 'All-rounder cricketer and futsal striker from Model Town, Lahore. Passionate about grassroots cricket development.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200&h=400&fit=crop', 'male', 'advanced', 'Cricket', 'Top-order Batsman / Right-arm Medium', 'Right-handed', 'Right-arm Fast Medium', TRUE, 'Friday Evenings, Weekends'),
(2, 'Left-handed top order batsman from Clifton Karachi. Playing tape ball and leather ball tournaments for 8+ years.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200&h=400&fit=crop', 'male', 'semi-pro', 'Cricket', 'Opening Batsman', 'Left-handed', 'Right-arm Off Break', TRUE, 'Saturdays & Sundays'),
(3, 'National ranking badminton player & certified junior coach in Islamabad. Available for competitive sparring & coaching.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&h=400&fit=crop', 'female', 'advanced', 'Badminton', 'Singles / Mixed Doubles Specialist', 'Right-handed', NULL, TRUE, 'Weekdays 5-8 PM, Weekends'),
(4, 'Fast bowler from Rawalpindi. Clocking 135+ kph. Always ready for high-intensity night matches under floodlights.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=1200&h=400&fit=crop', 'male', 'semi-pro', 'Cricket', 'Fast Bowler', 'Right-handed', 'Right-arm Express Fast', TRUE, 'Thursday to Sunday nights');

-- PLAYER STATS
INSERT INTO player_statistics (user_id, sport_id, matches_played, wins, potm_awards, cricket_runs, cricket_highest_score, cricket_wickets, cricket_best_bowling, mvp_points) VALUES
(1, 1, 48, 32, 7, 1420, 94, 29, '4/18', 340),
(2, 1, 65, 41, 11, 2180, 112, 12, '3/22', 490),
(3, 3, 36, 28, 9, 0, 0, 0, '0/0', 280),
(4, 1, 52, 35, 14, 380, 42, 78, '5/12', 560);

-- TEAMS
INSERT INTO teams (id, uuid, name, slug, manager_id, sport_id, city, logo_url, cover_url, description, recruitment_status, recruitment_notes, founded_year, home_ground, verified, matches_played, matches_won, matches_lost, win_rate) VALUES
(1, 'team-2001', 'Lahore Badshahs Cricket Club', 'lahore-badshahs-cc', 1, 1, 'Lahore', 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=200&h=200&fit=crop', 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1000&h=400&fit=crop', 'Premier tape ball and hard ball club based in Lahore Model Town. Multiple city champions.', 'open', 'Seeking death-overs specialist fast bowler and wicketkeeper batsman.', 2021, 'Model Town Ground, Lahore', TRUE, 42, 31, 11, 73.80),
(2, 'team-2002', 'Karachi Kings Academy XI', 'karachi-kings-academy-xi', 2, 1, 'Karachi', 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=200&h=200&fit=crop', 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=1000&h=400&fit=crop', 'Elite developmental squad competing in Karachi Super T20 Leagues and Inter-Club cups.', 'by_trial', 'Open trials scheduled for U-23 players next Sunday at Karachi Gymkhana.', 2022, 'Karachi Gymkhana Oval', TRUE, 38, 27, 11, 71.05),
(3, 'team-2003', 'Islamabad United Futsal Club', 'islamabad-united-fc', 3, 2, 'Islamabad', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=200&h=200&fit=crop', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1000&h=400&fit=crop', 'Fast-paced futsal and 7-a-side football club training in F-6 and F-8 Islamabad.', 'open', 'Looking for an energetic winger and agile goalkeeper.', 2023, 'F-6 Multi-Sport Arena', TRUE, 24, 18, 6, 75.00),
(4, 'team-2004', 'Rawalpindi Pacesetters', 'rawalpindi-pacesetters', 4, 1, 'Rawalpindi', 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=200&h=200&fit=crop', 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1000&h=400&fit=crop', 'Renowned for producing raw fast bowling talent from the twin cities.', 'closed', 'Roster complete for current season.', 2020, 'Ayub Park Stadium Rawalpindi', TRUE, 50, 36, 14, 72.00);

-- MATCHES
INSERT INTO matches (id, uuid, title, sport_id, creator_id, match_type, match_format, visibility, status, city, venue_name, venue_address, latitude, longitude, start_time, required_players, confirmed_players, skill_level, fee_per_player, rules_notes, livestream_url) VALUES
(1, 'match-3001', 'Lahore Super T20 Night Clash', 1, 1, 'competitive', 'T20 Tapeball', 'public', 'upcoming', 'Lahore', 'Model Town Cricket Ground', 'Model Town C-Block, Lahore', 31.4820, 74.3210, '2026-10-24 19:30:00', 16, 12, 'intermediate', 500.00, 'White tape ball, floodlights active. Proper sports kit required.', 'https://www.youtube.com/watch?v=live_match_stream_1'),
(2, 'match-3002', 'Karachi Beach Futsal 5v5 Friendly', 2, 2, 'friendly', '5-a-side Futsal', 'public', 'upcoming', 'Karachi', 'Clifton Turf Arena', 'Marine Drive, Block 4 Clifton, Karachi', 24.8138, 67.0300, '2026-10-25 18:00:00', 10, 8, 'all', 400.00, '20 mins per half. Bibs provided on ground.', NULL),
(3, 'match-3003', 'Islamabad Badminton Doubles Challenge', 3, 3, 'competitive', 'Doubles (Best of 3)', 'public', 'upcoming', 'Islamabad', 'F-6 Multi-Sport Complex', 'Sector F-6/1, Islamabad', 33.7294, 73.0754, '2026-10-26 17:00:00', 4, 3, 'advanced', 600.00, 'Yonex Mavis 350 shuttles will be used.', NULL),
(4, 'match-3004', 'Twin Cities Derby: Rawalpindi vs Islamabad', 1, 4, 'competitive', '25 Overs Hard Ball', 'public', 'completed', 'Rawalpindi', 'Ayub National Park Ground', 'Jhelum Road, Rawalpindi', 33.5651, 73.0845, '2026-10-14 14:00:00', 22, 22, 'semi-pro', 1000.00, 'Official umpires and live ball-by-ball score tracking on KhelHub.', 'https://www.youtube.com/watch?v=live_match_stream_demo');

-- MATCH RESULTS (For match #4)
INSERT INTO match_results (match_id, winner_team_id, winner_side, score_side_a, score_side_b, result_summary, player_of_the_match_id) VALUES
(4, 4, 'side_a', '214/7 (25.0)', '189/10 (23.4)', 'Rawalpindi Pacesetters won by 25 runs', 4);

-- TOURNAMENTS
INSERT INTO tournaments (id, uuid, title, slug, organizer_id, sport_id, format, city, venue, start_date, end_date, registration_deadline, max_teams, registered_teams_count, entry_fee, prize_pool, status, rules_text) VALUES
(1, 'tourn-4001', 'All Pakistan Tape-ball T20 Cup 2026', 'all-pakistan-tape-ball-t20-cup-2026', 7, 1, 'group_stage', 'Lahore', 'DHA Sports Complex Phase 5 & Model Town Ground', '2026-11-10', '2026-11-18', '2026-11-03', 16, 12, 15000.00, 500000.00, 'registration_open', 'Standard PCB tape-ball regulations. 8 overs per side group stage, 10 overs semi-finals and final. Maximum 14 players in roster.'),
(2, 'tourn-4002', 'Karachi Champions Futsal League Season 4', 'karachi-champions-futsal-league-s4', 2, 2, 'league', 'Karachi', 'Rahat Stadium & Clifton Arena', '2026-11-05', '2026-11-20', '2026-10-30', 12, 10, 12000.00, 250000.00, 'registration_open', '7-a-side FIFA futsal rules. 25 minutes half. Yellow and red card discipline policy in effect.'),
(3, 'tourn-4003', 'Federal Open Badminton Championship', 'federal-open-badminton-championship-2026', 3, 3, 'knockout', 'Islamabad', 'Pakistan Sports Complex Islamabad', '2026-11-15', '2026-11-17', '2026-11-08', 32, 24, 2000.00, 100000.00, 'registration_open', 'BWF singles and doubles format. 21 points standard rally scoring.');

-- LIVESTREAMS (Watch section)
INSERT INTO livestreams (id, uuid, title, sport_id, match_id, tournament_id, organizer_id, youtube_video_id, stream_status, scheduled_start, viewers_count, current_score, channel_name, thumbnail_url) VALUES
(1, 'stream-5001', 'Lahore Badshahs vs Faisalabad Lions - T20 Super Cup Semi Final', 1, 1, 1, 1, 'dQw4w9WgXcQ', 'live', '2026-10-17 19:00:00', 1420, 'LHR 142/4 (16.2 ov) | RR: 8.7', 'KhelHub Sports Live PK', 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=450&fit=crop'),
(2, 'stream-5002', 'Karachi Futsal Derby: Clifton FC vs Gulshan Titans', 2, 2, 2, 2, 'L_LUpnjgPso', 'upcoming', '2026-10-18 20:30:00', 450, 'Match starting at 8:30 PM PKT', 'Karachi Sports Network', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&h=450&fit=crop'),
(3, 'stream-5003', 'Twin Cities Derby Hard Ball Final Highlights & Wickets', 1, 4, 1, 7, '3JZ_D3ELwOQ', 'ended', '2026-10-14 14:00:00', 8900, 'Rawalpindi won by 25 runs', 'Grassroots Cricket PK', 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=800&h=450&fit=crop');

-- FACILITIES (OpenStreetMap integration)
INSERT INTO facilities (id, uuid, owner_id, name, facility_type, city, address, latitude, longitude, phone, hourly_rate, rating, reviews_count, amenities, image_url) VALUES
(1, 'fac-6001', 6, 'DHA Sports Complex Phase 5', 'cricket_ground', 'Lahore', 'Sector K, Phase 5 DHA, Lahore', 31.4682, 74.3912, '+92 42 35742200', 4500.00, 4.90, 42, '["High-mast LED Floodlights", "Grass Pitch", "Pavilion & Changing Rooms", "Ample Parking", "Live Streaming Tower"]', 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=500&fit=crop'),
(2, 'fac-6002', 6, 'Clifton Coastal Turf Arena', 'football_turf', 'Karachi', 'Beach Avenue, Block 4 Clifton, Karachi', 24.8138, 67.0300, '+92 321 9876543', 3500.00, 4.85, 36, '["FIFA Certified Artificial Turf", "Sea Breeze Arena", "Dressing Rooms", "Cafeteria", "Digital Scoreboard"]', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&h=500&fit=crop'),
(3, 'fac-6003', 3, 'F-6 Multi-Sport Courts & Arena', 'badminton_court', 'Islamabad', 'School Road, Sector F-6/1, Islamabad', 33.7294, 73.0754, '+92 51 2890123', 2000.00, 4.75, 29, '["Synthetic Wooden Badminton Flooring", "Air Conditioned", "Shower Rooms", "Pro Shop", "Coaching Staff"]', 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=500&fit=crop'),
(4, 'fac-6004', 5, 'Chenab Sports Stadium & Turf', 'cricket_ground', 'Faisalabad', 'Club Road, Civil Lines, Faisalabad', 31.4187, 73.0791, '+92 41 9200341', 3000.00, 4.65, 19, '["Natural Turf", "Floodlights", "Spectator Stands", "First Aid Room"]', 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=800&h=500&fit=crop');

-- MARKETPLACE LISTINGS
INSERT INTO marketplace_listings (id, uuid, seller_id, category, subcategory, sport_id, title, description, price, city, contact_phone, contact_whatsapp, image_url) VALUES
(1, 'mkt-7001', 8, 'products', 'Cricket Equipment', 1, 'Grade 1 Sialkot English Willow Player Edition Bat', 'Handcrafted master bat from Sialkot master bat makers. 8-10 straight grains, massive 40mm edges, balanced pickup (weight 2.7 lbs). Includes premium bat cover and anti-scuff sheet.', 28000.00, 'Sialkot', '+92 52 4589001', '+92 300 1234567', 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=600&h=400&fit=crop'),
(2, 'mkt-7002', 3, 'services', 'Coaching & Training', 3, 'Personalized 1-on-1 Badminton Coaching by National Medalist', 'Comprehensive 4-week training module covering footwork agility, smash power, drop shot deception, and mental tournament prep. Sessions at F-6 Islamabad.', 15000.00, 'Islamabad', '+92 333 1122334', '+92 333 1122334', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=400&fit=crop'),
(3, 'mkt-7003', 7, 'opportunities', 'Club Trials & Scholarships', 1, 'U-19 Fast Bowling Talent Hunt & Academy Scholarships', 'Open trials for aspiring fast bowlers (16-19 years) across Punjab. Top 3 selected bowlers receive 100% equipment sponsor and year-long elite coaching.', 0.00, 'Lahore', '+92 51 2890123', '+92 301 5566778', 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=600&h=400&fit=crop'),
(4, 'mkt-7004', 8, 'products', 'Footwear', 2, 'Elite AG Turf Football Boots (Sizes 40-45)', 'High-grip studs optimized for Pakistani artificial turf grounds. Dynamic fit collar and textured upper for surgical ball control.', 7500.00, 'Karachi', '+92 321 9876543', '+92 321 9876543', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop');

-- SOCIAL POSTS (Community feed)
INSERT INTO posts (id, uuid, user_id, sport_id, city, content, post_type, media_url, media_type, likes_count, comments_count, shares_count) VALUES
(1, 'post-8001', 1, 1, 'Lahore', 'Unbelievable thriller tonight at Model Town ground under floodlights! Chased down 185 with 2 balls to spare. Huge shoutout to Babar for that match-winning 74*! Tape-ball cricket in Lahore is simply unmatched 🔥🏏🇵🇰', 'highlight', 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=500&fit=crop', 'image', 148, 23, 12),
(2, 'post-8002', 3, 3, 'Islamabad', 'Proud to announce that our junior badminton squad from Islamabad secured 3 gold medals at the National Youth Sparring Series! Discipline, grit, and hours on the court paying dividends 🏸🥇', 'standard', 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=500&fit=crop', 'image', 94, 15, 6),
(3, 'post-8003', 4, 1, 'Rawalpindi', 'Looking for two top-order batsmen for our upcoming weekend league matches in Rawalpindi / Islamabad. If you play regular club cricket and can handle genuine pace, drop a comment or DM me on KhelHub!', 'recruitment', NULL, 'none', 56, 19, 8);
