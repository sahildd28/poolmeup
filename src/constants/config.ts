// ─── API ──────────────────────────────────────────────────────────────────────

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'https://api.zonepool.in/v1';

export const API_TIMEOUT_MS = 10_000;

// ─── Zone Logic ───────────────────────────────────────────────────────────────

export const ZONE_RADIUS = {
  sameCompany: 200,     // metres
  sameZone: 200,
  expandedZone: 500,
  global: 1000,
} as const;

export const ROUTE_CORRIDOR_MATCH_RADIUS_M = 400;

export const HOST_VISIBLE_BEFORE_DEPARTURE_MIN = 15;

// ─── Safety Rules ─────────────────────────────────────────────────────────────

export const SAFETY_RULES = {
  car4: { minWomen: 3, maxSeats: 4 },
  car7: { minWomen: 4, maxSeats: 7 },
  bike: { strictGenderMatch: true, maxSeats: 1 },
} as const;

// ─── Neighboring Companies ────────────────────────────────────────────────────
// Admin-defined in production, hardcoded here for MVP

export const NEIGHBORING_COMPANIES: Record<string, string[]> = {
  TCS: ['Deloitte', 'Wipro', 'Infosys', 'Cognizant', 'Accenture'],
  Deloitte: ['TCS', 'Wipro', 'Accenture', 'KPMG'],
  Wipro: ['TCS', 'Infosys', 'HCL', 'Mphasis'],
  Infosys: ['Wipro', 'TCS', 'Cognizant', 'Capgemini'],
  Accenture: ['Deloitte', 'TCS', 'IBM'],
};

// ─── Deep Link Scheme ─────────────────────────────────────────────────────────

export const APP_SCHEME = 'zonepool';
export const DEEP_LINK_PREFIXES = [
  `${APP_SCHEME}://`,
  'https://zonepool.in',
];

// ─── Pagination ───────────────────────────────────────────────────────────────

export const DEFAULT_PAGE_SIZE = 20;

// ─── Feature Flags ────────────────────────────────────────────────────────────

export const FEATURES = {
  enableRealTimeTracking: false, // enable when backend websocket is ready
  enablePayments: false,         // ZonePool is free — reserved for future
  enablePushNotifications: true,
  enableEmergencySOS: true,
} as const;
