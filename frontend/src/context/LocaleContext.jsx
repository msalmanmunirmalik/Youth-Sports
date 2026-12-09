import React, { createContext, useContext, useState } from 'react';

const LocaleContext = createContext();

export const DICTIONARY = {
  en: {
    home: 'Home',
    discover: 'Discover',
    matches: 'Matches',
    tournaments: 'Tournaments',
    teams: 'Teams',
    watch: 'Watch',
    community: 'Community',
    marketplace: 'Marketplace',
    pathways: 'Pathways',
    facilities: 'Facilities',
    news: 'News',
    dashboard: 'Dashboard',
    admin: 'Admin',
    login: 'Log In',
    register: 'Join',
    profile: 'My Profile',
    logout: 'Log Out',
    findMatch: 'Find a Match',
    organizeMatch: 'Organize a Match',
    createTeam: 'Create Team',
    createTournament: 'Host Tournament',
    publishPost: 'Share Update',
    upcomingMatches: 'Upcoming Matches Near You',
    liveTournaments: 'Live & Upcoming Tournaments',
    trendingContent: 'Trending Sports Content',
    liveStreams: 'Live Matches & Streams',
    discoverTeams: 'Discover Teams and Players',
    exploreSports: 'Explore Sports by Category',
    featuredFacilities: 'Featured Sports Facilities',
    popularCommunities: 'Popular Sports Communities',
    howItWorks: 'How Pakistan Sports Portal Works',
    joinCommunity: "Let's get back to the grounds",
    allCities: 'All Cities',
    allSports: 'All Sports',
    skillLevel: 'Skill Level',
    viewDetails: 'View Details',
    joinMatchBtn: 'Join Match',
    fullRoster: 'Full Roster',
    liveNow: 'LIVE NOW',
    freeToJoin: 'Free',
    pkr: 'PKR',
    perPlayer: '/ player',
    perHour: '/ hour'
  },
  ur: {
    home: 'ہوم',
    discover: 'دریافت کریں',
    matches: 'میچز',
    tournaments: 'ٹورنامنٹس',
    teams: 'ٹیمیں',
    watch: 'لائیو دیکھیں',
    community: 'کمیونٹی',
    marketplace: 'مارکیٹ پلیس',
    pathways: 'راہیں',
    facilities: 'کھیل کے میدان',
    news: 'خبریں',
    dashboard: 'ڈیش بورڈ',
    admin: 'ایڈمن پینل',
    login: 'لاگ اِن',
    register: 'رجسٹر ہوں',
    profile: 'میری پروفائل',
    logout: 'لاگ آؤٹ',
    findMatch: 'میچ تلاش کریں',
    organizeMatch: 'میچ منعقد کریں',
    createTeam: 'ٹیم بنائیں',
    createTournament: 'ٹورنامنٹ بنائیں',
    publishPost: 'پوسٹ شیئر کریں',
    upcomingMatches: 'آپ کے قریب آنے والے میچز',
    liveTournaments: 'لائیو اور آنے والے ٹورنامنٹس',
    trendingContent: 'مقبول اسپورٹس کنٹینٹ',
    liveStreams: 'لائیو اسٹریمنگ اور میچز',
    discoverTeams: 'ٹیمیں اور کھلاڑی دریافت کریں',
    exploreSports: 'کھیلوں کی کیٹیگریز',
    featuredFacilities: 'نمایاں اسپورٹس گراؤنڈز',
    popularCommunities: 'مقبول اسپورٹس کلبز',
    howItWorks: 'پاکستان اسپورٹس پورٹل کیسے کام کرتا ہے',
    joinCommunity: 'آئیں، واپس میدانوں میں',
    allCities: 'تمام شہر',
    allSports: 'تمام کھیل',
    skillLevel: 'مہارت کی سطح',
    viewDetails: 'تفصیلات دیکھیں',
    joinMatchBtn: 'میچ میں شامل ہوں',
    fullRoster: 'مکمل کھلاڑی',
    liveNow: 'لائیو نشر',
    freeToJoin: 'مفت',
    pkr: 'روپے',
    perPlayer: '/ فی کھلاڑی',
    perHour: '/ فی گھنٹہ'
  }
};

export const LocaleProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const t = (key) => DICTIONARY[lang]?.[key] || DICTIONARY['en']?.[key] || key;

  return (
    <LocaleContext.Provider value={{ lang, setLang, toggleLanguage, t, isUrdu: lang === 'ur' }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => useContext(LocaleContext);
