// Pakistan Sports Portal
// Daylight grounds: limestone canvas, turf actions, floodlight amber for live.

export const youthSportsTheme = {
  token: {
    colorPrimary: '#1F7A45',
    colorInfo: '#1F6A8A',
    colorSuccess: '#1F7A45',
    colorWarning: '#E39B12',
    colorError: '#B42318',
    colorLink: '#145C32',
    colorLinkHover: '#1F7A45',
    colorBgBase: '#F4F0E6',
    colorBgContainer: '#FFFCF8',
    colorBgLayout: '#F4F0E6',
    colorTextBase: '#1A1814',
    colorTextSecondary: '#5E584E',
    colorTextTertiary: '#5E584E',
    colorTextLightSolid: '#FFFFFF',
    colorBorder: '#E2D9C8',
    colorBorderSecondary: '#E2D9C8',
    colorSplit: '#E2D9C8',
    borderRadius: 10,
    borderRadiusLG: 16,
    fontFamily: '"Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 16,
    boxShadow: '0 1px 2px rgba(26, 24, 20, 0.06)',
    boxShadowSecondary: '0 16px 40px rgba(26, 24, 20, 0.08)',
  },
  components: {
    Button: {
      controlHeight: 44,
      borderRadius: 10,
      fontWeight: 650,
      primaryShadow: 'none',
    },
    Card: {
      borderRadiusLG: 16,
      boxShadowTertiary: '0 10px 28px rgba(26, 24, 20, 0.05)',
    },
    Tabs: {
      itemSelectedColor: '#145C32',
      inkBarColor: '#1F7A45',
      titleFontSize: 16,
      fontWeightStrong: 700,
    },
    Tag: {
      borderRadiusSM: 999,
    },
    Modal: {
      borderRadiusLG: 18,
    },
    Input: {
      controlHeight: 46,
      borderRadius: 10,
    },
    Select: {
      controlHeight: 46,
      borderRadius: 10,
    },
  },
};

export const khelHubTheme = youthSportsTheme;

export const BRAND = {
  name: 'Pakistan Sports Portal',
  shortName: 'Sports Portal',
  mark: 'PSP',
  tagline: 'Health is wealth.',
  taglineUr: 'صحت ہی دولت ہے۔',
  headline: "Let's get back to the grounds.",
  headlineUr: 'آئیں، واپس میدانوں میں۔',
  subheading: 'Find a match, a team, or an open ground in your city — and play again.',
  subheadingUr: 'اپنے شہر میں میچ، ٹیم یا کھلا میدان تلاش کریں اور دوبارہ کھیلیں۔',
  colors: {
    turf: '#1F7A45',
    turfDeep: '#145C32',
    flood: '#E39B12',
    ink: '#1A1814',
    muted: '#5E584E',
    canvas: '#F4F0E6',
    paper: '#FFFCF8',
    line: '#E2D9C8',
    primary: '#1F7A45',
    secondary: '#1A1814',
    accent: '#E39B12',
    bg: '#F4F0E6',
    border: '#E2D9C8',
  }
};
