export const ASSESSMENT_FEE = 4500;

export const PATHWAY_TYPES = [
  { id: 'all', label: 'All' },
  { id: 'scholarship', label: 'Scholarship' },
  { id: 'admission', label: 'University place' },
  { id: 'sponsorship', label: 'Sponsorship' },
  { id: 'brand', label: 'Brand' },
  { id: 'trial', label: 'Trial' }
];

const SEEKING = {
  scholarship: 'A scholarship',
  admission: 'A university place',
  sponsorship: 'A sponsorship',
  brand: 'A brand collaboration',
  trial: 'A trial'
};

const RANK = { beginner: 1, intermediate: 2, advanced: 3, 'semi-pro': 4 };

export const MOCK_PARTNERS = [
  { id: 'lums', name: 'LUMS', kind: 'University', city: 'Lahore', offers: 'Sports scholarships for students already in a degree.' },
  { id: 'pu', name: 'University of the Punjab', kind: 'University', city: 'Lahore', offers: 'Sports-quota places, read with the academic file.' },
  { id: 'nust', name: 'NUST', kind: 'University', city: 'Islamabad', offers: 'Admission support for athletes in engineering and sciences.' },
  { id: 'pgl', name: 'Pakistan Grassroots League', kind: 'Sports body', city: 'Lahore', offers: 'Trials, coaching years, and introductions to clubs.' },
  { id: 'sialkot', name: 'Sialkot Sports Gear Co.', kind: 'Sponsor', city: 'Sialkot', offers: 'Kit sponsorship and brand work for players with a record.' }
];

export const MOCK_PATHWAYS = [
  {
    id: 'pw-1',
    type: 'scholarship',
    title: 'LUMS sports scholarship',
    partner: 'LUMS',
    city: 'Lahore',
    country: 'Pakistan',
    sport: 'Cricket',
    minLevel: 'advanced',
    study: ['In university'],
    offer: 'A fee waiver read against your sporting record and your degree.',
    deadline: '15 Mar 2027'
  },
  {
    id: 'pw-2',
    type: 'admission',
    title: 'Punjab sports-quota place',
    partner: 'University of the Punjab',
    city: 'Lahore',
    country: 'Pakistan',
    sport: 'Cricket',
    minLevel: 'intermediate',
    study: ['In college', 'In university'],
    offer: 'Help preparing an admissions file for a sports place.',
    deadline: '30 Nov 2026'
  },
  {
    id: 'pw-3',
    type: 'admission',
    title: 'NUST athlete admission',
    partner: 'NUST',
    city: 'Islamabad',
    country: 'Pakistan',
    sport: 'Football / Futsal',
    minLevel: 'advanced',
    study: ['In college', 'In university'],
    offer: 'A place in engineering or sciences, with the sporting file attached.',
    deadline: '20 Jan 2027'
  },
  {
    id: 'pw-4',
    type: 'sponsorship',
    title: 'Sialkot kit sponsorship',
    partner: 'Sialkot Sports Gear Co.',
    city: 'Sialkot',
    country: 'Pakistan',
    sport: 'Cricket',
    minLevel: 'advanced',
    study: [],
    offer: 'A season of kit for a player whose record a club can stand behind.',
    deadline: 'Open'
  },
  {
    id: 'pw-5',
    type: 'brand',
    title: 'Match-day collaboration',
    partner: 'Lahore Beverages',
    city: 'Lahore',
    country: 'Pakistan',
    sport: 'Cricket',
    minLevel: 'intermediate',
    study: [],
    offer: 'A short collaboration around one televised or streamed club match.',
    deadline: 'Open'
  },
  {
    id: 'pw-6',
    type: 'trial',
    title: 'Grassroots pace trial',
    partner: 'Pakistan Grassroots League',
    city: 'Lahore',
    country: 'Pakistan',
    sport: 'Cricket',
    minLevel: 'intermediate',
    study: [],
    offer: 'An open trial. The three selected bowlers receive kit and a year of coaching.',
    deadline: '12 Dec 2026'
  },
  {
    id: 'pw-7',
    type: 'scholarship',
    title: 'Federal badminton scholarship',
    partner: 'Islamabad Sports Board',
    city: 'Islamabad',
    country: 'Pakistan',
    sport: 'Badminton',
    minLevel: 'advanced',
    study: ['In college', 'In university'],
    offer: 'Coaching costs covered for a season, for a player still in study.',
    deadline: '1 Feb 2027'
  }
];

export const readAthleteFile = (user) => {
  const role = user?.roleProfiles?.player || {};
  return {
    sport: role.primarySport || user?.primarySport || '',
    level: role.skillLevel || user?.skillLevel || '',
    studyStage: role.studyStage || user?.studyStage || '',
    institution: role.institution || user?.institution || '',
    fieldOfStudy: role.fieldOfStudy || user?.fieldOfStudy || '',
    achievements: role.achievements || user?.achievements || '',
    experience: role.experience || user?.experience || '',
    seeking: role.seeking || user?.seeking || ''
  };
};

export const fileReady = (file) => Boolean(file.sport && file.studyStage && file.achievements);

export const explainFit = (file, item) => {
  if (!file.sport) {
    return { fits: false, sentence: 'Add your sport on your profile, and this can be read against you.' };
  }
  if (item.sport !== 'Any' && file.sport !== item.sport) {
    return { fits: false, sentence: `This is for ${item.sport}. Your file says ${file.sport}.` };
  }
  if (item.minLevel && file.level && (RANK[file.level] || 0) < (RANK[item.minLevel] || 0)) {
    return { fits: false, sentence: `It asks for ${item.minLevel} level. Your file says ${file.level}.` };
  }
  if (item.minLevel && !file.level) {
    return { fits: false, sentence: 'Add your level so this can be compared.' };
  }
  if (item.study?.length && file.studyStage && !item.study.includes(file.studyStage)) {
    return {
      fits: false,
      sentence: `It is open while you are ${item.study.join(' or ').toLowerCase()}. Your file says ${file.studyStage.toLowerCase()}.`
    };
  }
  if (item.study?.length && !file.studyStage) {
    return { fits: false, sentence: 'Add where you are in your study.' };
  }
  const studyBit = file.studyStage ? `, and you are ${file.studyStage.toLowerCase()}` : '';
  const levelBit = file.level ? ` at ${file.level} level` : '';
  let sentence = `You play ${file.sport}${levelBit}${studyBit}. This asks for that.`;
  if (file.seeking && file.seeking === SEEKING[item.type]) {
    sentence += ` You asked for ${file.seeking.toLowerCase()}.`;
  }
  return { fits: true, sentence };
};

export const typeLabel = (id) => PATHWAY_TYPES.find((type) => type.id === id)?.label || id;

const BOARD_KEY = 'psp_pathways_v1';

export const loadBoard = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(BOARD_KEY) || 'null');
    if (saved?.pathways && saved?.partners && saved?.requests && saved?.payments) return saved;
  } catch {
    /* seed a fresh board */
  }
  const board = {
    pathways: MOCK_PATHWAYS.map((item) => ({ ...item, postedBy: item.partner })),
    partners: MOCK_PARTNERS.map((item) => ({ ...item })),
    requests: [],
    payments: []
  };
  localStorage.setItem(BOARD_KEY, JSON.stringify(board));
  return board;
};

export const saveBoard = (board) => {
  localStorage.setItem(BOARD_KEY, JSON.stringify(board));
  return board;
};

export const visibleRequests = (board, user) => {
  const role = user?.activeRole || 'player';
  if (role === 'advisor' || role === 'admin') return board.requests;
  return board.requests.filter((item) => item.athleteId === user?.id);
};
