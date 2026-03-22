// ─── Core Enums ───────────────────────────────────────────────────────────────

export type VehicleType = 'car_4' | 'car_7' | 'bike';
export type UserRole = 'host' | 'consumer' | 'both';
export type UserGender = 'male' | 'female' | 'other';
export type RideStatus = 'completed' | 'cancelled' | 'active' | 'pending';
export type RequestStatus = 'pending' | 'accepted' | 'declined';
export type ZoneMatchType = 'same_company' | 'same_zone' | 'expanded_zone' | 'global';
export type RepeatSchedule = 'once' | 'weekdays' | 'daily' | 'custom';
export type RidePhase = 'waiting' | 'inTransit' | 'nearDrop' | 'completed';

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  initials: string;
  email: string;
  company: string;
  designation: string;
  zone: string;
  rating: number;
  totalRides: number;
  role: UserRole;
  gender: UserGender;
  vehicleType?: VehicleType;
  vehicleModel?: string;
  avatarUrl?: string;
  isVerified: boolean;
  emergencyContacts?: EmergencyContact[];
  createdAt: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
}

// ─── Host / Pool ───────────────────────────────────────────────────────────────

export interface Occupant {
  userId: string;
  gender: UserGender;
  name: string;
  initials: string;
}

export interface Host {
  id: string;
  user: User;
  vehicleType: VehicleType;
  vehicleModel: string;
  vehiclePlate?: string;
  totalSeats: number;
  availableSeats: number;
  occupants: Occupant[];
  departureTime: string;
  departureTimestamp: number;
  dropZone: string;
  dropCoordinates?: Coordinate;
  routeCorridor?: Coordinate[];
  rating: number;
  status: 'active' | 'full' | 'departed' | 'cancelled';
  isNearRoute?: boolean;
  isWomenOnly?: boolean;
  distanceAway?: string;
  distanceMeters?: number;
  zoneMatchType?: ZoneMatchType;
  repeatSchedule?: RepeatSchedule;
  selectedDays?: string[];
  notifyOnRequest: boolean;
  autoAcceptPastRiders: boolean;
}

// ─── Ride ──────────────────────────────────────────────────────────────────────

export interface RideHistory {
  id: string;
  date: string;
  dateLabel: string;
  monthLabel: string;
  title: string;
  partnerName: string;
  partnerInitials: string;
  dropLocation: string;
  status: RideStatus;
  amount?: number;
  rating?: number;
  wasHost: boolean;
  rideCode: string;
  vehicleType?: VehicleType;
}

export interface ActiveRide {
  id: string;
  host: Host;
  rideCode: string;
  phase: RidePhase;
  startedAt: string;
  coRiders: Pick<User, 'id' | 'name' | 'initials' | 'gender'>[];
}

// ─── Community ────────────────────────────────────────────────────────────────

export interface Community {
  id: string;
  name: string;
  company: string;
  location: string;
  building: string;
  activePools: number;
  lookingForPool: number;
  totalMembers: number;
  isJoined: boolean;
  isVerified: boolean;
  logoInitial: string;
  logoColor: string;
  logoBg: string;
  adminIds: string[];
}

export interface CommunityFeedItem {
  id: string;
  userId: string;
  userInitials: string;
  userName: string;
  action: 'hosting' | 'completed' | 'joined';
  description: string;
  timestamp: string;
  minutesAgo: number;
}

// ─── Pool Request ─────────────────────────────────────────────────────────────

export interface PoolRequest {
  id: string;
  hostId: string;
  requesterId: string;
  requesterName: string;
  requesterInitials: string;
  requesterGender: UserGender;
  etaMinutes: number;
  status: RequestStatus;
  createdAt: string;
}

// ─── Zone ─────────────────────────────────────────────────────────────────────

export interface Zone {
  id: string;
  name: string;
  label: string;
  companies: string[];
  centerCoordinate: Coordinate;
  radiusKm: number;
  neighboringZones: string[];
}

export interface ZoneResult {
  hosts: Host[];
  matchType: ZoneMatchType;
  radiusKm: number;
  message: string;
}

// ─── Shared ───────────────────────────────────────────────────────────────────

export interface Coordinate {
  lat: number;
  lng: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
