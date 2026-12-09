// Pakistan Sports Portal API client
// Supports live PHP CodeIgniter 4 backend AND local realistic Mock fallback

import {
  MOCK_MATCHES,
  MOCK_TEAMS,
  MOCK_TOURNAMENTS,
  MOCK_STREAMS,
  MOCK_FACILITIES,
  MOCK_MARKETPLACE,
  MOCK_POSTS,
  MOCK_USERS,
  MOCK_NOTIFICATIONS,
  MOCK_ARTICLES,
  MOCK_SPORTS,
  MOCK_CITIES
} from './mockData';
import { ASSESSMENT_FEE, loadBoard, readAthleteFile, saveBoard, visibleRequests } from '../pathways/pathways';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'; // default true for standalone demo

// JWT Storage Helpers
export const getAuthToken = () => localStorage.getItem('khelhub_token');
export const setAuthToken = (token) => localStorage.setItem('khelhub_token', token);
export const removeAuthToken = () => localStorage.removeItem('khelhub_token');

const PATHWAY_KEYS = ['achievements', 'institution', 'fieldOfStudy', 'studyStage', 'experience', 'seeking'];

export const getStoredUser = () => {
  try {
    const data = localStorage.getItem('khelhub_user');
    if (!data) return MOCK_USERS[0];
    const stored = JSON.parse(data);
    if (stored?.id !== 1) return stored;
    const seed = MOCK_USERS[0];
    const next = { ...stored };
    let filled = false;
    PATHWAY_KEYS.forEach((key) => {
      if (next[key] == null || next[key] === '') {
        next[key] = seed[key];
        filled = true;
      }
    });
    if (filled) setStoredUser(next);
    return next;
  } catch {
    return MOCK_USERS[0];
  }
};
export const setStoredUser = (user) => localStorage.setItem('khelhub_user', JSON.stringify(user));

// In-Memory state for live interactivity during demo
let matchesState = [...MOCK_MATCHES];
let teamsState = [...MOCK_TEAMS];
let tournamentsState = [...MOCK_TOURNAMENTS];
let facilitiesState = [...MOCK_FACILITIES];
let marketplaceState = [...MOCK_MARKETPLACE];
let postsState = [...MOCK_POSTS];
let usersState = [...MOCK_USERS];
let notificationsState = [...MOCK_NOTIFICATIONS];
let articlesState = [...MOCK_ARTICLES];

export const apiClient = {
  // Generic request dispatcher
  async request(endpoint, options = {}) {
    if (USE_MOCK) {
      return this.handleMock(endpoint, options);
    }

    const token = getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    };

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'API error');
      }
      return data;
    } catch (err) {
      console.warn(`Backend call failed (${err.message}), falling back to mock service for ${endpoint}`);
      return this.handleMock(endpoint, options);
    }
  },

  // Mock handler simulating CodeIgniter 4 RESTful responses
  async handleMock(endpoint, options = {}) {
    await new Promise((res) => setTimeout(res, 120));

    const method = options.method || 'GET';
    const body = options.body ? JSON.parse(options.body) : {};

    // 1. AUTH
    if (endpoint === '/auth/login' && method === 'POST') {
      const user = usersState.find((u) => u.email === body.email) || usersState[0];
      const token = 'mock_jwt_token_' + Date.now();
      setAuthToken(token);
      setStoredUser(user);
      return { success: true, message: 'Login successful', data: { token, user } };
    }

    if (endpoint === '/auth/register' && method === 'POST') {
      const newUser = {
        id: usersState.length + 1,
        uuid: 'usr-' + (1000 + usersState.length + 1),
        name: body.name,
        email: body.email,
        phone: body.phone,
        city: body.city || 'Lahore',
        province: 'Punjab',
        roles: [body.role || 'player'],
        activeRole: body.role || 'player',
        isVerified: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop',
        cover: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200&h=400&fit=crop',
        bio: body.bio || 'Grassroots sports athlete on Pakistan Sports Portal.',
        primarySport: body.primarySport || 'Cricket',
        skillLevel: body.skillLevel || 'intermediate',
        playingPosition: body.playingPosition || 'Player',
        isAvailable: true,
        followersCount: 1,
        followingCount: 3,
        stats: { matchesPlayed: 0, wins: 0, potmAwards: 0, runs: 0, wickets: 0, mvpPoints: 0 }
      };
      usersState.unshift(newUser);
      const token = 'mock_jwt_token_' + Date.now();
      setAuthToken(token);
      setStoredUser(newUser);
      return { success: true, message: 'Registration successful', data: { token, user: newUser } };
    }

    // 2. MATCHES
    if (endpoint.startsWith('/matches')) {
      if (method === 'GET' && !endpoint.includes('/', 9)) {
        return { success: true, data: matchesState };
      }
      if (method === 'POST') {
        const newMatch = {
          id: matchesState.length + 1,
          uuid: 'match-' + (3000 + matchesState.length + 1),
          title: body.title,
          sport: body.sport || 'Cricket',
          sportSlug: (body.sport || 'cricket').toLowerCase().replace(/[^a-z]/g, ''),
          matchFormat: body.matchFormat || 'T20 Tapeball',
          matchType: body.matchType || 'friendly',
          visibility: body.visibility || 'public',
          status: 'upcoming',
          city: body.city || 'Lahore',
          venue: body.venue || 'City Sports Arena',
          address: body.address || `${body.venue}, ${body.city}`,
          latitude: body.latitude || 31.5204,
          longitude: body.longitude || 74.3587,
          startTime: body.startTime || '2026-10-30 19:00:00',
          requiredPlayers: Number(body.requiredPlayers) || 14,
          confirmedPlayers: 1,
          skillLevel: body.skillLevel || 'all',
          feePerPlayer: Number(body.feePerPlayer) || 0,
          creatorName: getStoredUser()?.name || 'Hamza Tariq',
          creatorAvatar: getStoredUser()?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
          rulesNotes: body.rulesNotes || 'Standard match rules apply.',
          participants: [
            { id: getStoredUser()?.id || 1, name: getStoredUser()?.name || 'Hamza Tariq', role: 'Captain', position: 'All-rounder' }
          ]
        };
        matchesState.unshift(newMatch);
        return { success: true, message: 'Match organized successfully', data: newMatch };
      }
      if (endpoint.includes('/join') && method === 'POST') {
        const idMatch = endpoint.match(/\/matches\/(\d+)\/join/);
        const matchId = idMatch ? Number(idMatch[1]) : 1;
        const target = matchesState.find((m) => m.id === matchId);
        if (target && target.confirmedPlayers < target.requiredPlayers) {
          target.confirmedPlayers += 1;
          const user = getStoredUser();
          target.participants.push({
            id: user?.id || 99,
            name: user?.name || 'CurrentUser',
            role: 'Player',
            position: user?.playingPosition || 'Player'
          });
        }
        return { success: true, message: 'Joined match successfully', data: target };
      }
      if (endpoint.includes('/results') && method === 'POST') {
        const idMatch = endpoint.match(/\/matches\/(\d+)\/results/);
        const matchId = idMatch ? Number(idMatch[1]) : 1;
        const target = matchesState.find((m) => m.id === matchId);
        if (target) {
          target.status = 'completed';
          target.result = {
            winnerTeam: body.winnerTeam || 'Side A',
            scoreSideA: body.scoreSideA || '180/5',
            scoreSideB: body.scoreSideB || '175/8',
            summary: body.summary || 'Won by 5 runs',
            potmName: body.potmName || 'Hamza Tariq'
          };
        }
        return { success: true, message: 'Match result published', data: target };
      }
    }

    // 3. TEAMS
    if (endpoint.startsWith('/teams')) {
      if (method === 'GET') {
        return { success: true, data: teamsState };
      }
      if (method === 'POST') {
        const newTeam = {
          id: teamsState.length + 1,
          uuid: 'team-' + (2000 + teamsState.length + 1),
          name: body.name,
          slug: body.name.toLowerCase().replace(/\s+/g, '-'),
          sport: body.sport || 'Cricket',
          sportSlug: (body.sport || 'cricket').toLowerCase(),
          city: body.city || 'Lahore',
          managerName: getStoredUser()?.name || 'Hamza Tariq',
          logo: body.logo || 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=200&h=200&fit=crop',
          cover: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1000&h=400&fit=crop',
          description: body.description || 'New sports team formed on Pakistan Sports Portal.',
          recruitmentStatus: body.recruitmentStatus || 'open',
          recruitmentNotes: body.recruitmentNotes || 'Open for tryouts.',
          homeGround: body.homeGround || 'Local Sports Complex',
          isVerified: false,
          stats: { matchesPlayed: 0, matchesWon: 0, matchesLost: 0, winRate: '0%' },
          roster: [{ id: getStoredUser()?.id || 1, name: getStoredUser()?.name || 'Hamza Tariq', role: 'Captain', jersey: 7 }]
        };
        teamsState.unshift(newTeam);
        return { success: true, message: 'Team created successfully', data: newTeam };
      }
    }

    // 4. TOURNAMENTS
    if (endpoint.startsWith('/tournaments')) {
      if (method === 'GET') {
        return { success: true, data: tournamentsState };
      }
      if (method === 'POST') {
        const newTourn = {
          id: tournamentsState.length + 1,
          uuid: 'tourn-' + (4000 + tournamentsState.length + 1),
          title: body.title,
          slug: body.title.toLowerCase().replace(/\s+/g, '-'),
          sport: body.sport || 'Cricket',
          sportSlug: (body.sport || 'cricket').toLowerCase(),
          format: body.format || 'group_stage',
          city: body.city || 'Lahore',
          venue: body.venue || 'DHA Sports Complex',
          startDate: body.startDate || '2026-11-20',
          endDate: body.endDate || '2026-11-28',
          registrationDeadline: body.registrationDeadline || '2026-11-15',
          maxTeams: Number(body.maxTeams) || 16,
          registeredTeamsCount: 1,
          entryFee: Number(body.entryFee) || 5000,
          prizePool: Number(body.prizePool) || 100000,
          banner: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200&h=500&fit=crop',
          status: 'registration_open',
          organizer: getStoredUser()?.name || 'Tournament Organizer',
          rules: body.rules || 'Standard rules apply. Referee decision final.',
          sponsors: ['Pakistan Sports Portal'],
          standings: [],
          fixtures: []
        };
        tournamentsState.unshift(newTourn);
        return { success: true, message: 'Tournament created successfully', data: newTourn };
      }
    }

    // 5. STREAMS
    if (endpoint.startsWith('/streams')) {
      return { success: true, data: MOCK_STREAMS };
    }

    // 6. FACILITIES
    if (endpoint.startsWith('/facilities')) {
      if (method === 'GET') {
        return { success: true, data: facilitiesState };
      }
      if (endpoint.includes('/book') && method === 'POST') {
        return { success: true, message: 'Booking inquiry submitted to venue manager!' };
      }
    }

    // 7. MARKETPLACE
    if (endpoint.startsWith('/marketplace')) {
      if (method === 'GET') {
        return { success: true, data: marketplaceState };
      }
      if (method === 'POST') {
        const newListing = {
          id: marketplaceState.length + 1,
          uuid: 'mkt-' + (7000 + marketplaceState.length + 1),
          category: body.category || 'products',
          categoryLabel: body.category === 'services' ? 'Services' : body.category === 'opportunities' ? 'Opportunities' : 'Products',
          subcategory: body.subcategory || 'Gear',
          title: body.title,
          description: body.description,
          price: Number(body.price) || 0,
          city: body.city || 'Lahore',
          sellerName: getStoredUser()?.name || 'Sports Seller',
          phone: body.phone || '+92 300 0000000',
          whatsapp: body.whatsapp || '+92 300 0000000',
          image: body.image || 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=600&h=400&fit=crop',
          inquiries: 0
        };
        marketplaceState.unshift(newListing);
        return { success: true, message: 'Listing published', data: newListing };
      }
    }

    // 8. POSTS & FEED
    if (endpoint.startsWith('/posts')) {
      if (method === 'GET') {
        return { success: true, data: postsState };
      }
      if (method === 'POST') {
        if (endpoint.includes('/like')) {
          const id = Number(endpoint.match(/\/posts\/(\d+)\/like/)[1]);
          const post = postsState.find((p) => p.id === id);
          if (post) post.likesCount += 1;
          return { success: true, data: { likesCount: post?.likesCount || 0 } };
        }
        if (endpoint.includes('/comments')) {
          const id = Number(endpoint.match(/\/posts\/(\d+)\/comments/)[1]);
          const post = postsState.find((p) => p.id === id);
          if (post) {
            post.commentsCount += 1;
            post.comments.push({
              id: Date.now(),
              author: getStoredUser()?.name || 'User',
              text: body.text,
              time: 'Just now'
            });
          }
          return { success: true, message: 'Comment posted', data: post };
        }
        const newPost = {
          id: postsState.length + 1,
          uuid: 'post-' + (8000 + postsState.length + 1),
          author: getStoredUser()?.name || 'Hamza Tariq',
          authorCity: getStoredUser()?.city || 'Lahore',
          authorAvatar: getStoredUser()?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
          sport: body.sport || 'Cricket',
          content: body.content,
          image: body.image || null,
          likesCount: 0,
          commentsCount: 0,
          sharesCount: 0,
          createdAt: 'Just now',
          comments: []
        };
        postsState.unshift(newPost);
        return { success: true, message: 'Post published to sports community', data: newPost };
      }
    }

    // 9. ARTICLES / NEWS
    if (endpoint.startsWith('/articles')) {
      return { success: true, data: articlesState };
    }

    // 10. NOTIFICATIONS
    if (endpoint.startsWith('/notifications')) {
      return { success: true, data: notificationsState };
    }

    // 11. PATHWAYS
    if (endpoint.startsWith('/pathways')) {
      const board = loadBoard();
      const user = getStoredUser();
      const role = user?.activeRole || 'player';

      if (endpoint === '/pathways' && method === 'GET') {
        return {
          success: true,
          data: {
            pathways: board.pathways,
            partners: board.partners,
            requests: visibleRequests(board, user),
            payments: board.payments.filter((item) => role === 'advisor' || role === 'admin' || item.athleteId === user?.id)
          }
        };
      }

      if (endpoint === '/pathways' && method === 'POST') {
        if (role !== 'advisor' && role !== 'partner' && role !== 'admin') {
          return { success: false, message: 'Only an advisor or a partner can post a pathway.' };
        }
        const partnerName = body.partner || user?.roleProfiles?.partner?.organizationName || user?.name || 'Partner';
        let partner = board.partners.find((item) => item.name === partnerName);
        if (!partner) {
          partner = {
            id: `pt-${Date.now()}`,
            name: partnerName,
            kind: user?.roleProfiles?.partner?.partnerKind || (role === 'advisor' ? 'Sports body' : 'University'),
            city: body.city || user?.city || 'Lahore',
            offers: body.offer || 'A place posted from a partner account.',
            userId: user?.id
          };
          board.partners.unshift(partner);
        }
        const pathway = {
          id: `pw-${Date.now()}`,
          type: body.type,
          title: body.title,
          partner: partner.name,
          partnerId: partner.id,
          city: body.city,
          country: body.country || 'Pakistan',
          sport: body.sport,
          minLevel: body.minLevel,
          study: body.study || [],
          offer: body.offer,
          deadline: body.deadline || 'Open',
          postedBy: user?.name,
          postedById: user?.id
        };
        board.pathways.unshift(pathway);
        saveBoard(board);
        return { success: true, message: 'Pathway posted', data: pathway };
      }

      if (endpoint === '/pathways/requests' && method === 'POST') {
        const open = board.requests.find((item) => item.athleteId === user?.id && item.status !== 'answered');
        if (open) return { success: true, message: 'You already have an open assessment.', data: open };
        const request = {
          id: `req-${Date.now()}`,
          athleteId: user?.id,
          athleteName: user?.name,
          note: body.note || '',
          fee: ASSESSMENT_FEE,
          status: 'awaiting_payment',
          file: body.file || readAthleteFile(user),
          shortlist: [],
          advisorNote: '',
          createdAt: new Date().toISOString()
        };
        board.requests.unshift(request);
        saveBoard(board);
        return { success: true, message: 'Assessment opened. The fee is still due.', data: request };
      }

      const payMatch = endpoint.match(/^\/pathways\/requests\/([^/]+)\/pay$/);
      if (payMatch && method === 'POST') {
        const request = board.requests.find((item) => item.id === payMatch[1]);
        if (!request) return { success: false, message: 'Request not found.' };
        if (request.athleteId !== user?.id) return { success: false, message: 'This request belongs to another athlete.' };
        if (request.status === 'awaiting_payment') {
          const payment = {
            id: `pay-${Date.now()}`,
            requestId: request.id,
            athleteId: user.id,
            amount: request.fee,
            reference: `PSP-${Date.now().toString(36).toUpperCase()}`,
            paidAt: new Date().toISOString()
          };
          board.payments.unshift(payment);
          request.status = 'paid';
          request.paymentReference = payment.reference;
          request.paidAt = payment.paidAt;
          saveBoard(board);
          return { success: true, message: 'Fee received.', data: { request, payment } };
        }
        return { success: true, message: 'Already paid.', data: { request } };
      }

      const shortMatch = endpoint.match(/^\/pathways\/requests\/([^/]+)\/shortlist$/);
      if (shortMatch && method === 'POST') {
        if (role !== 'advisor' && role !== 'admin') {
          return { success: false, message: 'Only an advisor can return a shortlist.' };
        }
        const request = board.requests.find((item) => item.id === shortMatch[1]);
        if (!request) return { success: false, message: 'Request not found.' };
        if (request.status !== 'paid') return { success: false, message: 'The fee has not been paid.' };
        const ids = Array.isArray(body.pathwayIds) ? body.pathwayIds.slice(0, 3) : [];
        if (ids.length === 0) return { success: false, message: 'Choose at least one pathway.' };
        request.status = 'answered';
        request.shortlist = ids;
        request.advisorNote = body.note || '';
        request.advisorName = user?.name;
        request.answeredAt = new Date().toISOString();
        saveBoard(board);
        return { success: true, message: 'Shortlist returned.', data: request };
      }
    }

    // 12. ADMIN ANALYTICS
    if (endpoint.startsWith('/admin')) {
      return {
        success: true,
        data: {
          overview: {
            totalUsers: 1420,
            totalMatches: 312,
            totalTournaments: 28,
            totalTeams: 86,
            totalFacilities: 45,
            totalListings: 114
          },
          charts: {
            usersByCity: [
              { city: 'Lahore', count: 540 },
              { city: 'Karachi', count: 420 },
              { city: 'Islamabad', count: 210 },
              { city: 'Rawalpindi', count: 140 },
              { city: 'Faisalabad', count: 110 }
            ],
            matchesBySport: [
              { sport: 'Cricket', count: 180 },
              { sport: 'Football / Futsal', count: 75 },
              { sport: 'Badminton', count: 32 },
              { sport: 'Tennis / Padel', count: 15 },
              { sport: 'Basketball', count: 10 }
            ]
          },
          users: usersState
        }
      };
    }

    return { success: true, data: null };
  }
};
