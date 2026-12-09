// Pakistan Sports Portal mock database
// Designed for seamless transition to CodeIgniter 4 MySQL RESTful API

export const MOCK_CITIES = [
  'All Cities',
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Sialkot',
  'Quetta',
  'Gujranwala'
];

export const MOCK_SPORTS = [
  { id: 1, slug: 'cricket', name: 'Cricket', nameUr: 'کرکٹ', icon: 'TrophyOutlined', minPlayers: 11, maxPlayers: 22, image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=400&fit=crop' },
  { id: 2, slug: 'football', name: 'Football / Futsal', nameUr: 'فٹبال / فٹسل', icon: 'AimOutlined', minPlayers: 5, maxPlayers: 22, image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&h=400&fit=crop' },
  { id: 3, slug: 'badminton', name: 'Badminton', nameUr: 'بیڈمنٹن', icon: 'ThunderboltOutlined', minPlayers: 2, maxPlayers: 4, image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&h=400&fit=crop' },
  { id: 4, slug: 'tennis', name: 'Tennis / Padel', nameUr: 'ٹینس / پیڈل', icon: 'FireOutlined', minPlayers: 2, maxPlayers: 4, image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&h=400&fit=crop' },
  { id: 5, slug: 'basketball', name: 'Basketball', nameUr: 'باسکٹ بال', icon: 'DribbbleOutlined', minPlayers: 3, maxPlayers: 10, image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop' },
  { id: 6, slug: 'squash', name: 'Squash', nameUr: 'سکواش', icon: 'RocketOutlined', minPlayers: 2, maxPlayers: 2, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop' },
  { id: 7, slug: 'table-tennis', name: 'Table Tennis', nameUr: 'ٹیبل ٹینس', icon: 'SwapOutlined', minPlayers: 2, maxPlayers: 4, image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?w=600&h=400&fit=crop' },
  { id: 8, slug: 'volleyball', name: 'Volleyball', nameUr: 'والی بال', icon: 'TeamOutlined', minPlayers: 6, maxPlayers: 12, image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&h=400&fit=crop' }
];

export const MOCK_USERS = [
  {
    id: 1,
    uuid: 'usr-1001',
    name: 'Hamza Tariq',
    email: 'hamza.tariq@khelhub.pk',
    phone: '+92 300 4567891',
    city: 'Lahore',
    province: 'Punjab',
    roles: ['player', 'team_manager'],
    activeRole: 'player',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop',
    cover: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200&h=400&fit=crop',
    bio: 'All-rounder cricketer and futsal striker from Model Town, Lahore. Passionate about grassroots cricket development and youth leagues.',
    primarySport: 'Cricket',
    skillLevel: 'advanced',
    playingPosition: 'Top-order Batsman / Right-arm Medium',
    battingStyle: 'Right-handed',
    bowlingStyle: 'Right-arm Fast Medium',
    isAvailable: true,
    preferredDays: 'Friday Evenings & Weekends',
    achievements: 'Lahore Badshahs. 1,420 runs, highest 94, 29 wickets. Seven player-of-the-match awards in city tape-ball.',
    institution: 'University of the Punjab',
    fieldOfStudy: 'Business',
    studyStage: 'In university',
    experience: 'Captain of a Model Town side. Club cricket through the week, and Friday-night futsal.',
    seeking: 'A scholarship',
    followersCount: 382,
    followingCount: 145,
    stats: {
      matchesPlayed: 48,
      wins: 32,
      potmAwards: 7,
      runs: 1420,
      highestScore: 94,
      wickets: 29,
      bestBowling: '4/18',
      mvpPoints: 340
    }
  },
  {
    id: 2,
    uuid: 'usr-1002',
    name: 'Babar Ali Khan',
    email: 'babar.ali@khelhub.pk',
    phone: '+92 321 9876543',
    city: 'Karachi',
    province: 'Sindh',
    roles: ['player', 'tournament_organizer'],
    activeRole: 'player',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    cover: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200&h=400&fit=crop',
    bio: 'Left-handed opening batsman from Clifton Karachi. Playing tape ball and leather ball tournaments for 8+ years.',
    primarySport: 'Cricket',
    skillLevel: 'semi-pro',
    playingPosition: 'Opening Batsman',
    battingStyle: 'Left-handed',
    bowlingStyle: 'Right-arm Off Break',
    isAvailable: true,
    preferredDays: 'Saturdays & Sundays',
    followersCount: 620,
    followingCount: 190,
    stats: {
      matchesPlayed: 65,
      wins: 41,
      potmAwards: 11,
      runs: 2180,
      highestScore: 112,
      wickets: 12,
      bestBowling: '3/22',
      mvpPoints: 490
    }
  },
  {
    id: 3,
    uuid: 'usr-1003',
    name: 'Zainab Fatima',
    email: 'zainab.fatima@khelhub.pk',
    phone: '+92 333 1122334',
    city: 'Islamabad',
    province: 'Federal',
    roles: ['player', 'coach'],
    activeRole: 'coach',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    cover: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&h=400&fit=crop',
    bio: 'National ranking badminton player & certified junior coach in Islamabad. Offering training sessions and competitive sparring.',
    primarySport: 'Badminton',
    skillLevel: 'advanced',
    playingPosition: 'Singles / Mixed Doubles Specialist',
    isAvailable: true,
    preferredDays: 'Weekdays 5-8 PM, Weekends',
    followersCount: 510,
    followingCount: 120,
    stats: {
      matchesPlayed: 36,
      wins: 28,
      potmAwards: 9,
      runs: 0,
      highestScore: 0,
      wickets: 0,
      bestBowling: '0/0',
      mvpPoints: 280
    }
  },
  {
    id: 4,
    uuid: 'usr-1004',
    name: 'Shaheen Malik',
    email: 'shaheen.malik@khelhub.pk',
    phone: '+92 301 5566778',
    city: 'Rawalpindi',
    province: 'Punjab',
    roles: ['player', 'team_manager'],
    activeRole: 'player',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
    cover: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=1200&h=400&fit=crop',
    bio: 'Raw fast bowler from Rawalpindi. Clocking 135+ kph. Always ready for high-intensity night matches under floodlights.',
    primarySport: 'Cricket',
    skillLevel: 'semi-pro',
    playingPosition: 'Fast Bowler',
    battingStyle: 'Right-handed',
    bowlingStyle: 'Right-arm Express Fast',
    isAvailable: true,
    preferredDays: 'Thursday to Sunday nights',
    followersCount: 780,
    followingCount: 210,
    stats: {
      matchesPlayed: 52,
      wins: 35,
      potmAwards: 14,
      runs: 380,
      highestScore: 42,
      wickets: 78,
      bestBowling: '5/12',
      mvpPoints: 560
    }
  }
];

export const MOCK_MATCHES = [
  {
    id: 1,
    uuid: 'match-3001',
    title: 'Lahore Super T20 Floodlight Night Clash',
    sport: 'Cricket',
    sportSlug: 'cricket',
    matchFormat: 'T20 Tapeball',
    matchType: 'competitive',
    visibility: 'public',
    status: 'upcoming',
    city: 'Lahore',
    venue: 'Model Town Cricket Ground',
    address: 'C-Block Model Town, Lahore',
    latitude: 31.4820,
    longitude: 74.3210,
    startTime: '2026-10-24 19:30:00',
    requiredPlayers: 16,
    confirmedPlayers: 12,
    skillLevel: 'intermediate',
    feePerPlayer: 500,
    creatorName: 'Hamza Tariq',
    creatorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    rulesNotes: 'White tape ball, floodlights active. Proper sports shoes mandatory.',
    livestreamUrl: 'https://www.youtube.com/watch?v=live_match_stream_1',
    participants: [
      { id: 1, name: 'Hamza Tariq', role: 'Captain (Side A)', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', position: 'All-rounder' },
      { id: 2, name: 'Babar Ali Khan', role: 'Captain (Side B)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', position: 'Opening Batsman' },
      { id: 4, name: 'Shaheen Malik', role: 'Player', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', position: 'Fast Bowler' },
      { id: 5, name: 'Bilal Asif', role: 'Player', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop', position: 'Wicketkeeper' }
    ]
  },
  {
    id: 2,
    uuid: 'match-3002',
    title: 'Karachi Beach Futsal 5v5 Under Floodlights',
    sport: 'Football / Futsal',
    sportSlug: 'football',
    matchFormat: '5-a-side Futsal',
    matchType: 'friendly',
    visibility: 'public',
    status: 'upcoming',
    city: 'Karachi',
    venue: 'Clifton Turf Arena',
    address: 'Marine Drive, Block 4 Clifton, Karachi',
    latitude: 24.8138,
    longitude: 67.0300,
    startTime: '2026-10-25 18:00:00',
    requiredPlayers: 10,
    confirmedPlayers: 8,
    skillLevel: 'all',
    feePerPlayer: 400,
    creatorName: 'Babar Ali Khan',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rulesNotes: '20 minutes per half. Bibs provided on ground. No metal cleats.',
    livestreamUrl: null,
    participants: [
      { id: 2, name: 'Babar Ali Khan', role: 'Captain', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', position: 'Striker' },
      { id: 7, name: 'Farhan Zaidi', role: 'Player', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop', position: 'Goalkeeper' }
    ]
  },
  {
    id: 3,
    uuid: 'match-3003',
    title: 'Islamabad Badminton Doubles Challenge',
    sport: 'Badminton',
    sportSlug: 'badminton',
    matchFormat: 'Doubles (Best of 3)',
    matchType: 'competitive',
    visibility: 'public',
    status: 'upcoming',
    city: 'Islamabad',
    venue: 'F-6 Multi-Sport Complex',
    address: 'Sector F-6/1, Islamabad',
    latitude: 33.7294,
    longitude: 73.0754,
    startTime: '2026-10-26 17:00:00',
    requiredPlayers: 4,
    confirmedPlayers: 3,
    skillLevel: 'advanced',
    feePerPlayer: 600,
    creatorName: 'Zainab Fatima',
    creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rulesNotes: 'Yonex Mavis 350 shuttles will be used. Non-marking shoes mandatory.',
    livestreamUrl: null,
    participants: [
      { id: 3, name: 'Zainab Fatima', role: 'Captain', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', position: 'Specialist' }
    ]
  },
  {
    id: 4,
    uuid: 'match-3004',
    title: 'Twin Cities Derby: Rawalpindi vs Islamabad',
    sport: 'Cricket',
    sportSlug: 'cricket',
    matchFormat: '25 Overs Hard Ball',
    matchType: 'competitive',
    visibility: 'public',
    status: 'completed',
    city: 'Rawalpindi',
    venue: 'Ayub National Park Ground',
    address: 'Jhelum Road, Rawalpindi',
    latitude: 33.5651,
    longitude: 73.0845,
    startTime: '2026-10-14 14:00:00',
    requiredPlayers: 22,
    confirmedPlayers: 22,
    skillLevel: 'semi-pro',
    feePerPlayer: 1000,
    creatorName: 'Shaheen Malik',
    creatorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rulesNotes: 'Official PCB registered umpires. Ball-by-ball score tracking on Pakistan Sports Portal.',
    livestreamUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    result: {
      winnerTeam: 'Rawalpindi Pacesetters',
      winnerSide: 'side_a',
      scoreSideA: '214/7 (25.0)',
      scoreSideB: '189/10 (23.4)',
      summary: 'Rawalpindi Pacesetters won by 25 runs',
      potmName: 'Shaheen Malik (5/28 & 34*)'
    },
    participants: [
      { id: 4, name: 'Shaheen Malik', role: 'Captain', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', position: 'Fast Bowler' }
    ]
  },
  {
    id: 5,
    uuid: 'match-3005',
    title: 'Faisalabad Tape-ball Super League Clash',
    sport: 'Cricket',
    sportSlug: 'cricket',
    matchFormat: '10 Overs Tapeball',
    matchType: 'league',
    visibility: 'public',
    status: 'upcoming',
    city: 'Faisalabad',
    venue: 'Chenab Sports Stadium',
    address: 'Club Road, Civil Lines, Faisalabad',
    latitude: 31.4187,
    longitude: 73.0791,
    startTime: '2026-10-27 20:00:00',
    requiredPlayers: 18,
    confirmedPlayers: 14,
    skillLevel: 'competitive',
    feePerPlayer: 350,
    creatorName: 'Umer Farooq',
    creatorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rulesNotes: 'Standard 10-over tapeball cup format.',
    livestreamUrl: null,
    participants: []
  }
];

export const MOCK_TEAMS = [
  {
    id: 1,
    uuid: 'team-2001',
    name: 'Lahore Badshahs Cricket Club',
    slug: 'lahore-badshahs-cc',
    sport: 'Cricket',
    sportSlug: 'cricket',
    city: 'Lahore',
    managerName: 'Hamza Tariq',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=200&h=200&fit=crop',
    cover: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1000&h=400&fit=crop',
    description: 'Premier tape ball and hard ball club based in Lahore Model Town. Multiple city tournament champions.',
    recruitmentStatus: 'open',
    recruitmentNotes: 'Seeking death-overs specialist fast bowler and wicketkeeper batsman.',
    homeGround: 'Model Town Ground, Lahore',
    isVerified: true,
    stats: {
      matchesPlayed: 42,
      matchesWon: 31,
      matchesLost: 11,
      winRate: '73.8%'
    },
    roster: [
      { id: 1, name: 'Hamza Tariq', role: 'Captain / All-rounder', jersey: 7 },
      { id: 4, name: 'Shaheen Malik', role: 'Fast Bowler', jersey: 10 },
      { id: 8, name: 'Bilal Asif', role: 'Wicketkeeper Batsman', jersey: 18 },
      { id: 9, name: 'Taimoor Mirza', role: 'Power Hitter', jersey: 99 },
      { id: 10, name: 'Khurram Chakwal', role: 'Middle Order', jersey: 23 }
    ]
  },
  {
    id: 2,
    uuid: 'team-2002',
    name: 'Karachi Kings Academy XI',
    slug: 'karachi-kings-academy-xi',
    sport: 'Cricket',
    sportSlug: 'cricket',
    city: 'Karachi',
    managerName: 'Babar Ali Khan',
    logo: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=200&h=200&fit=crop',
    cover: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=1000&h=400&fit=crop',
    description: 'Elite developmental squad competing in Karachi Super T20 Leagues and Inter-Club trophies.',
    recruitmentStatus: 'by_trial',
    recruitmentNotes: 'Open trials scheduled for U-23 players next Sunday at Karachi Gymkhana.',
    homeGround: 'Karachi Gymkhana Oval',
    isVerified: true,
    stats: {
      matchesPlayed: 38,
      matchesWon: 27,
      matchesLost: 11,
      winRate: '71.1%'
    },
    roster: [
      { id: 2, name: 'Babar Ali Khan', role: 'Captain / Opener', jersey: 56 },
      { id: 11, name: 'Saad Ali', role: 'Top Order', jersey: 14 },
      { id: 12, name: 'Danish Aziz', role: 'All-rounder', jersey: 21 },
      { id: 13, name: 'Mir Hamza', role: 'Left-arm Pacer', jersey: 9 }
    ]
  },
  {
    id: 3,
    uuid: 'team-2003',
    name: 'Islamabad United Futsal Club',
    slug: 'islamabad-united-fc',
    sport: 'Football / Futsal',
    sportSlug: 'football',
    city: 'Islamabad',
    managerName: 'Zainab Fatima',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=200&h=200&fit=crop',
    cover: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1000&h=400&fit=crop',
    description: 'Fast-paced futsal and 7-a-side football club training in F-6 and F-8 Islamabad.',
    recruitmentStatus: 'open',
    recruitmentNotes: 'Looking for an energetic winger and agile goalkeeper.',
    homeGround: 'F-6 Multi-Sport Arena',
    isVerified: true,
    stats: {
      matchesPlayed: 24,
      matchesWon: 18,
      matchesLost: 6,
      winRate: '75.0%'
    },
    roster: [
      { id: 3, name: 'Zainab Fatima', role: 'Team Manager', jersey: 1 },
      { id: 14, name: 'Shahid Shinwari', role: 'Forward / Striker', jersey: 10 },
      { id: 15, name: 'Ahmad Niazi', role: 'Defender', jersey: 4 },
      { id: 16, name: 'Usman Ghani', role: 'Goalkeeper', jersey: 13 }
    ]
  },
  {
    id: 4,
    uuid: 'team-2004',
    name: 'Rawalpindi Pacesetters',
    slug: 'rawalpindi-pacesetters',
    sport: 'Cricket',
    sportSlug: 'cricket',
    city: 'Rawalpindi',
    managerName: 'Shaheen Malik',
    logo: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=200&h=200&fit=crop',
    cover: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1000&h=400&fit=crop',
    description: 'Renowned for producing raw fast bowling talent from the twin cities.',
    recruitmentStatus: 'closed',
    recruitmentNotes: 'Roster complete for current season.',
    homeGround: 'Ayub Park Stadium Rawalpindi',
    isVerified: true,
    stats: {
      matchesPlayed: 50,
      matchesWon: 36,
      matchesLost: 14,
      winRate: '72.0%'
    },
    roster: [
      { id: 4, name: 'Shaheen Malik', role: 'Captain / Fast Bowler', jersey: 19 },
      { id: 17, name: 'Zaman Khan', role: 'Slinger Pacer', jersey: 90 },
      { id: 18, name: 'Ihsanullah', role: 'Express Fast', jersey: 33 }
    ]
  }
];

export const MOCK_TOURNAMENTS = [
  {
    id: 1,
    uuid: 'tourn-4001',
    title: 'All Pakistan Tape-ball T20 Cup 2026',
    slug: 'all-pakistan-tape-ball-t20-cup-2026',
    sport: 'Cricket',
    sportSlug: 'cricket',
    format: 'group_stage',
    city: 'Lahore',
    venue: 'DHA Sports Complex Phase 5 & Model Town Ground',
    startDate: '2026-11-10',
    endDate: '2026-11-18',
    registrationDeadline: '2026-11-03',
    maxTeams: 16,
    registeredTeamsCount: 12,
    entryFee: 15000,
    prizePool: 500000,
    banner: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200&h=500&fit=crop',
    status: 'registration_open',
    organizer: 'Pakistan Grassroots League',
    rules: 'Standard PCB tape-ball regulations. 8 overs per side group stage, 10 overs semi-finals and final. Maximum 14 players in roster. White tape ball provided.',
    sponsors: ['Sialkot Sports Gear Co.', 'Pakistan Sports Portal', 'Lahore Beverages'],
    standings: [
      { position: 1, team: 'Lahore Badshahs CC', played: 3, won: 3, lost: 0, nrr: '+2.410', points: 6 },
      { position: 2, team: 'Faisalabad Lions', played: 3, won: 2, lost: 1, nrr: '+0.850', points: 4 },
      { position: 3, team: 'Gujranwala Strikers', played: 3, won: 1, lost: 2, nrr: '-0.320', points: 2 },
      { position: 4, team: 'Sialkot Stallions Academy', played: 3, won: 0, lost: 3, nrr: '-2.940', points: 0 }
    ],
    fixtures: [
      { id: 101, round: 'Semi Final 1', teamA: 'Lahore Badshahs CC', teamB: 'Faisalabad Lions', date: '2026-11-16 19:00', venue: 'DHA Phase 5 Main Ground', scoreA: '168/4 (10.0)', scoreB: '154/7 (10.0)', status: 'completed', winner: 'Lahore Badshahs CC' },
      { id: 102, round: 'Semi Final 2', teamA: 'Karachi Kings Academy XI', teamB: 'Rawalpindi Pacesetters', date: '2026-11-16 21:00', venue: 'DHA Phase 5 Main Ground', scoreA: null, scoreB: null, status: 'scheduled', winner: null },
      { id: 103, round: 'Grand Final', teamA: 'Lahore Badshahs CC', teamB: 'Winner SF2', date: '2026-11-18 20:00', venue: 'Model Town Floodlight Stadium', scoreA: null, scoreB: null, status: 'scheduled', winner: null }
    ]
  },
  {
    id: 2,
    uuid: 'tourn-4002',
    title: 'Karachi Champions Futsal League Season 4',
    slug: 'karachi-champions-futsal-league-s4',
    sport: 'Football / Futsal',
    sportSlug: 'football',
    format: 'league',
    city: 'Karachi',
    venue: 'Rahat Stadium & Clifton Arena',
    startDate: '2026-11-05',
    endDate: '2026-11-20',
    registrationDeadline: '2026-10-30',
    maxTeams: 12,
    registeredTeamsCount: 10,
    entryFee: 12000,
    prizePool: 250000,
    banner: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&h=500&fit=crop',
    status: 'registration_open',
    organizer: 'Karachi Youth Football Federation',
    rules: '7-a-side FIFA futsal rules. 25 minutes half. Yellow and red card discipline policy in effect.',
    sponsors: ['Coastal Energy', 'Karachi City Sports'],
    standings: [
      { position: 1, team: 'Clifton Coastal FC', played: 4, won: 4, lost: 0, gd: '+12', points: 12 },
      { position: 2, team: 'Gulshan United', played: 4, won: 3, lost: 1, gd: '+6', points: 9 },
      { position: 3, team: 'Defence Strikers', played: 4, won: 1, lost: 3, gd: '-4', points: 3 },
      { position: 4, team: 'North Nazimabad FC', played: 4, won: 0, lost: 4, gd: '-14', points: 0 }
    ],
    fixtures: [
      { id: 201, round: 'Matchday 5', teamA: 'Clifton Coastal FC', teamB: 'Gulshan United', date: '2026-11-12 19:30', venue: 'Clifton Turf Arena', scoreA: null, scoreB: null, status: 'scheduled', winner: null }
    ]
  },
  {
    id: 3,
    uuid: 'tourn-4003',
    title: 'Federal Open Badminton Championship 2026',
    slug: 'federal-open-badminton-championship-2026',
    sport: 'Badminton',
    sportSlug: 'badminton',
    format: 'knockout',
    city: 'Islamabad',
    venue: 'Pakistan Sports Complex Islamabad',
    startDate: '2026-11-15',
    endDate: '2026-11-17',
    registrationDeadline: '2026-11-08',
    maxTeams: 32,
    registeredTeamsCount: 24,
    entryFee: 2000,
    prizePool: 100000,
    banner: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&h=500&fit=crop',
    status: 'registration_open',
    organizer: 'Islamabad Badminton Association',
    rules: 'BWF singles and doubles format. 21 points standard 3-set rally scoring.',
    sponsors: ['Yonex Pakistan', 'Islamabad Sports Board'],
    standings: [],
    fixtures: []
  }
];

export const MOCK_STREAMS = [
  {
    id: 1,
    uuid: 'stream-5001',
    title: 'Lahore Badshahs vs Faisalabad Lions - T20 Super Cup Semi Final',
    sport: 'Cricket',
    sportSlug: 'cricket',
    youtubeVideoId: 'dQw4w9WgXcQ', // Demo stream video
    status: 'live',
    scheduledStart: '2026-10-17 19:00:00',
    viewersCount: 1840,
    currentScore: 'LHR 142/4 (16.2 ov) | RR: 8.7 | Target: 175',
    channelName: 'Pakistan Sports Portal Live',
    thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=450&fit=crop',
    comments: [
      { id: 1, user: 'Ali Raza', text: 'Hamza is batting on another level tonight! What a six over long-on!', time: '1 min ago' },
      { id: 2, user: 'Usman Tariq', text: 'Pace attack from Faisalabad needs a yorker right now.', time: 'Just now' }
    ]
  },
  {
    id: 2,
    uuid: 'stream-5002',
    title: 'Karachi Futsal Derby: Clifton FC vs Gulshan Titans',
    sport: 'Football / Futsal',
    sportSlug: 'football',
    youtubeVideoId: 'L_LUpnjgPso',
    status: 'upcoming',
    scheduledStart: '2026-10-18 20:30:00',
    viewersCount: 420,
    currentScore: 'Match starting at 8:30 PM PKT',
    channelName: 'Karachi Sports Network',
    thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&h=450&fit=crop',
    comments: []
  },
  {
    id: 3,
    uuid: 'stream-5003',
    title: 'Twin Cities Derby Hard Ball Final Highlights & Wickets',
    sport: 'Cricket',
    sportSlug: 'cricket',
    youtubeVideoId: '3JZ_D3ELwOQ',
    status: 'ended',
    scheduledStart: '2026-10-14 14:00:00',
    viewersCount: 9400,
    currentScore: 'Rawalpindi won by 25 runs (Shaheen 5/28)',
    channelName: 'Grassroots Cricket PK',
    thumbnail: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=800&h=450&fit=crop',
    comments: []
  }
];

export const MOCK_FACILITIES = [
  {
    id: 1,
    uuid: 'fac-6001',
    name: 'DHA Sports Complex Phase 5',
    type: 'cricket_ground',
    typeLabel: 'Cricket Ground & Nets',
    city: 'Lahore',
    address: 'Sector K, Phase 5 DHA, Lahore',
    latitude: 31.4682,
    longitude: 74.3912,
    phone: '+92 42 35742200',
    hourlyRate: 4500,
    rating: 4.9,
    reviewsCount: 42,
    openingHours: '06:00 AM - 12:00 AM',
    amenities: ['High-mast LED Floodlights', 'Grass Pitch', 'Pavilion & Changing Rooms', 'Ample Parking', 'Live Streaming Tower'],
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=500&fit=crop'
  },
  {
    id: 2,
    uuid: 'fac-6002',
    name: 'Clifton Coastal Turf Arena',
    type: 'football_turf',
    typeLabel: 'Football Turf',
    city: 'Karachi',
    address: 'Beach Avenue, Block 4 Clifton, Karachi',
    latitude: 24.8138,
    longitude: 67.0300,
    phone: '+92 321 9876543',
    hourlyRate: 3500,
    rating: 4.85,
    reviewsCount: 36,
    openingHours: '05:00 PM - 02:00 AM',
    amenities: ['FIFA Certified Artificial Turf', 'Sea Breeze Arena', 'Dressing Rooms', 'Cafeteria', 'Digital Scoreboard'],
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&h=500&fit=crop'
  },
  {
    id: 3,
    uuid: 'fac-6003',
    name: 'F-6 Multi-Sport Courts & Arena',
    type: 'badminton_court',
    typeLabel: 'Badminton Courts',
    city: 'Islamabad',
    address: 'School Road, Sector F-6/1, Islamabad',
    latitude: 33.7294,
    longitude: 73.0754,
    phone: '+92 51 2890123',
    hourlyRate: 2000,
    rating: 4.75,
    reviewsCount: 29,
    openingHours: '07:00 AM - 11:00 PM',
    amenities: ['Synthetic Wooden Badminton Flooring', 'Air Conditioned', 'Shower Rooms', 'Pro Shop', 'Coaching Staff'],
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=500&fit=crop'
  },
  {
    id: 4,
    uuid: 'fac-6004',
    name: 'Chenab Sports Stadium & Turf',
    type: 'cricket_ground',
    typeLabel: 'Cricket & Football Complex',
    city: 'Faisalabad',
    address: 'Club Road, Civil Lines, Faisalabad',
    latitude: 31.4187,
    longitude: 73.0791,
    phone: '+92 41 9200341',
    hourlyRate: 3000,
    rating: 4.65,
    reviewsCount: 19,
    openingHours: '06:00 AM - 11:30 PM',
    amenities: ['Natural Turf', 'Floodlights', 'Spectator Stands', 'First Aid Room'],
    image: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=800&h=500&fit=crop'
  }
];

export const MOCK_MARKETPLACE = [
  {
    id: 1,
    uuid: 'mkt-7001',
    category: 'products',
    categoryLabel: 'Products',
    subcategory: 'Cricket Equipment',
    title: 'Grade 1 Sialkot English Willow Player Edition Bat',
    description: 'Handcrafted master bat from Sialkot master bat makers. 8-10 straight grains, massive 40mm edges, balanced pickup (weight 2.7 lbs). Includes premium bat cover and anti-scuff sheet.',
    price: 28000,
    city: 'Sialkot',
    sellerName: 'Sialkot Sports Gear Co.',
    phone: '+92 52 4589001',
    whatsapp: '+92 300 1234567',
    image: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=600&h=400&fit=crop',
    inquiries: 14
  },
  {
    id: 2,
    uuid: 'mkt-7002',
    category: 'services',
    categoryLabel: 'Services',
    subcategory: 'Coaching & Training',
    title: 'Personalized 1-on-1 Badminton Coaching by National Medalist',
    description: 'Comprehensive 4-week training module covering footwork agility, smash power, drop shot deception, and mental tournament prep. Sessions at F-6 Islamabad.',
    price: 15000,
    city: 'Islamabad',
    sellerName: 'Zainab Fatima (National Ranking)',
    phone: '+92 333 1122334',
    whatsapp: '+92 333 1122334',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=400&fit=crop',
    inquiries: 22
  },
  {
    id: 3,
    uuid: 'mkt-7003',
    category: 'opportunities',
    categoryLabel: 'Opportunities',
    subcategory: 'Club Trials & Scholarships',
    title: 'U-19 Fast Bowling Talent Hunt & Academy Scholarships',
    description: 'Open trials for aspiring fast bowlers (16-19 years) across Punjab. Top 3 selected bowlers receive 100% equipment sponsor and year-long elite coaching.',
    price: 0,
    city: 'Lahore',
    sellerName: 'Pakistan Grassroots League',
    phone: '+92 51 2890123',
    whatsapp: '+92 301 5566778',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=600&h=400&fit=crop',
    inquiries: 58
  },
  {
    id: 4,
    uuid: 'mkt-7004',
    category: 'products',
    categoryLabel: 'Products',
    subcategory: 'Footwear',
    title: 'Elite AG Turf Football Boots (Sizes 40-45)',
    description: 'High-grip studs optimized for Pakistani artificial turf grounds. Dynamic fit collar and textured upper for surgical ball control.',
    price: 7500,
    city: 'Karachi',
    sellerName: 'Karachi Football Mart',
    phone: '+92 321 9876543',
    whatsapp: '+92 321 9876543',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop',
    inquiries: 9
  }
];

export const MOCK_POSTS = [
  {
    id: 1,
    uuid: 'post-8001',
    author: 'Hamza Tariq',
    authorCity: 'Lahore',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    sport: 'Cricket',
    content: 'Unbelievable thriller tonight at Model Town ground under floodlights! Chased down 185 with 2 balls to spare. Huge shoutout to Babar for that match-winning 74*! Tape-ball cricket in Lahore is simply unmatched 🔥🏏🇵🇰',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=500&fit=crop',
    likesCount: 148,
    commentsCount: 23,
    sharesCount: 12,
    createdAt: '2 hours ago',
    comments: [
      { id: 1, author: 'Babar Ali Khan', text: 'What a partnership bhai! That cover drive on the 19th over sealed the game!', time: '1 hour ago' },
      { id: 2, author: 'Shaheen Malik', text: 'Next week is our turn! Ready to bowl with 140 pace at Model Town!', time: '30 mins ago' }
    ]
  },
  {
    id: 2,
    uuid: 'post-8002',
    author: 'Zainab Fatima',
    authorCity: 'Islamabad',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    sport: 'Badminton',
    content: 'Proud to announce that our junior badminton squad from Islamabad secured 3 gold medals at the National Youth Sparring Series! Discipline, grit, and hours on the court paying dividends 🏸🥇',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=500&fit=crop',
    likesCount: 94,
    commentsCount: 15,
    sharesCount: 6,
    createdAt: '5 hours ago',
    comments: [
      { id: 3, author: 'Ayesha Khan', text: 'Heartiest congratulations coach! The young girls played with exceptional composure.', time: '3 hours ago' }
    ]
  },
  {
    id: 3,
    uuid: 'post-8003',
    author: 'Shaheen Malik',
    authorCity: 'Rawalpindi',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    sport: 'Cricket',
    content: 'Looking for two top-order batsmen for our upcoming weekend league matches in Rawalpindi / Islamabad. If you play regular club cricket and can handle genuine pace, drop a comment or DM me on Pakistan Sports Portal!',
    image: null,
    likesCount: 56,
    commentsCount: 19,
    sharesCount: 8,
    createdAt: 'Yesterday',
    comments: [
      { id: 4, author: 'Kamran Akmal Jr', text: 'Interested bhai! Sending you my match video highlights.', time: '12 hours ago' }
    ]
  }
];

export const MOCK_ARTICLES = [
  {
    id: 1,
    title: 'The Rise of Night Tape-ball Cricket Leagues in Pakistan',
    slug: 'rise-of-night-tapeball-cricket-pakistan',
    author: 'Zohaib Hassan',
    sport: 'Cricket',
    category: 'Analysis & Features',
    date: 'Oct 15, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=450&fit=crop',
    summary: 'How community floodlights, live streaming, and grassroots organizers transformed street cricket into a professional economy with thousands of fans.',
    content: 'From the historic streets of Lahore to the bustling corridors of Karachi, tape-ball cricket has evolved from informal evening entertainment to a structured, highly competitive sports movement. With Pakistan Sports Portal providing digitized player statistics, match organization, and livestreaming, grassroots heroes now receive nationwide recognition.'
  },
  {
    id: 2,
    title: 'Grassroots Futsal: How Urban Youth are Revolutionizing Pakistani Football',
    slug: 'grassroots-futsal-pakistan-youth',
    author: 'Rehan Qureshi',
    sport: 'Football / Futsal',
    category: 'Interviews & Stories',
    date: 'Oct 12, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&h=450&fit=crop',
    summary: 'With artificial turf facilities popping up across major cities, futsal is fast becoming Pakistan’s top urban recreational sport.',
    content: 'The availability of modern synthetic turf facilities in Karachi, Lahore, and Islamabad has catalyzed a boom in 5-a-side and 7-a-side football. Local leagues now attract top players, offering prize money and scouting opportunities for national selections.'
  }
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: 'match_invite',
    title: 'Match Invitation',
    body: 'Babar Ali Khan invited you to join "Karachi Beach Futsal 5v5 Under Floodlights" on Oct 25.',
    time: '25 mins ago',
    isRead: false
  },
  {
    id: 2,
    type: 'tournament_alert',
    title: 'Tournament Fixture Scheduled',
    body: 'Your semi-final match in "All Pakistan Tape-ball T20 Cup" is set for Nov 16 at DHA Phase 5.',
    time: '2 hours ago',
    isRead: false
  },
  {
    id: 3,
    type: 'social_like',
    title: 'New Reaction',
    body: 'Shaheen Malik and 14 others cheered your match highlight post.',
    time: '5 hours ago',
    isRead: true
  }
];
