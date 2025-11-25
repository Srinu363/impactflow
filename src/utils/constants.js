// ================================
// API ROUTES
// ================================
export const API_ENDPOINTS = {
  AUTH_LOGIN: '/auth/login',
  AUTH_SIGNUP: '/auth/signup',
  AUTH_VERIFY: '/auth/verify-email',
  AUTH_FORGOT_PASSWORD: '/auth/forgot-password',
  AUTH_RESET_PASSWORD: '/auth/reset-password',
  AUTH_ME: '/auth/me',

  PROJECTS: '/projects',
  PROJECT_DETAIL: '/projects/:id',
  PROJECT_SUPPORT: '/projects/:id/support',

  DASHBOARD_STATS: '/dashboard/stats',
  DASHBOARD_ACTIVITIES: '/dashboard/activities',

  USER_PROFILE: '/user/profile',
  USER_IMPACT: '/user/impact',

  BILLING_SUBSCRIPTION: '/billing/subscription',
  BILLING_INVOICES: '/billing/invoices',
  BILLING_UPGRADE: '/billing/upgrade',

  TEAM_MEMBERS: '/team/members',
  TEAM_INVITE: '/team/invite',

  CASE_STUDIES: '/case-studies',
  JOURNAL: '/journal',

  SUPPORT_FAQ: '/support/faq',
};

// ================================
// PROJECT CATEGORIES
// ================================
export const PROJECT_CATEGORIES = [
  { id: 'trees', name: 'Trees', icon: '🌳' },
  { id: 'plastic', name: 'Plastic', icon: '🧴' },
  { id: 'carbon', name: 'Carbon', icon: '☁️' },
  { id: 'water', name: 'Water', icon: '💧' },
];

// ================================
// PRICING PLANS
// ================================
export const PRICING_PLANS = [
  { id: 'personal', name: 'Personal', price: 9, features: 6 },
  { id: 'business', name: 'Business', price: 49, features: 12, popular: true },
  { id: 'enterprise', name: 'Enterprise', price: 'Custom', features: 'Unlimited' },
];

// ================================
// USER ROLES
// ================================
export const USER_ROLES = [
  { id: 'admin', name: 'Admin', permissions: ['all'] },
  { id: 'member', name: 'Member', permissions: ['read', 'write'] },
  { id: 'viewer', name: 'Viewer', permissions: ['read'] },
];

// ================================
// NOTIFICATION TYPES
// ================================
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
};

// ================================
// LOADING STATES
// ================================
export const LOADING_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};
