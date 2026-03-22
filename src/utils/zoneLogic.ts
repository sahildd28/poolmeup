import { Host, User, Coordinate, ZoneResult, ZoneMatchType } from '@/types/models';
import { NEIGHBORING_COMPANIES, ZONE_RADIUS, SAFETY_RULES } from '@constants/config';

// ─── Zone Expansion ───────────────────────────────────────────────────────────

export function resolveZoneHosts(allHosts: Host[], currentUser: User): ZoneResult {
  const sameCompany = allHosts.filter((h) => h.user.company === currentUser.company);
  if (sameCompany.length > 0) {
    return {
      hosts: sameCompany, matchType: 'same_company',
      radiusKm: ZONE_RADIUS.sameCompany / 1000,
      message: `${sameCompany.length} ${currentUser.company} pools available`,
    };
  }

  const sameZone = allHosts.filter((h) => h.user.zone === currentUser.zone);
  if (sameZone.length > 0) {
    return {
      hosts: sameZone, matchType: 'same_zone',
      radiusKm: ZONE_RADIUS.sameZone / 1000,
      message: `No ${currentUser.company} pools. Showing zone pools`,
    };
  }

  const neighbors = NEIGHBORING_COMPANIES[currentUser.company] ?? [];
  const expanded = allHosts.filter((h) => neighbors.includes(h.user.company));
  if (expanded.length > 0) {
    return {
      hosts: expanded, matchType: 'expanded_zone',
      radiusKm: ZONE_RADIUS.expandedZone / 1000,
      message: `Zone expanded to nearby IT parks (500m)`,
    };
  }

  return {
    hosts: allHosts, matchType: 'global',
    radiusKm: ZONE_RADIUS.global / 1000,
    message: `Global zone active — all verified IT park pools`,
  };
}

// ─── Safety Validation ────────────────────────────────────────────────────────

export interface SeatValidationResult {
  isValid: boolean;
  reason?: string;
  safetyWarning?: string;
}

export function validateSeatRequest(host: Host, requester: User): SeatValidationResult {
  if (host.occupants.length >= host.totalSeats) {
    return { isValid: false, reason: 'Pool is full' };
  }

  if (host.vehicleType === 'bike') {
    if (host.isWomenOnly && requester.gender !== 'female') {
      return { isValid: false, reason: 'This bike pool is women-only' };
    }
    if (requester.gender !== host.user.gender) {
      return {
        isValid: false,
        reason: 'Bike pools require same-gender pairing for safety',
        safetyWarning: 'ZonePool enforces strict gender pairing on 2-wheelers.',
      };
    }
  }

  if (host.vehicleType === 'car_4' || host.vehicleType === 'car_7') {
    const rules = host.vehicleType === 'car_7' ? SAFETY_RULES.car7 : SAFETY_RULES.car4;
    const currentWomen = host.occupants.filter((o) => o.gender === 'female').length;
    const newWomenCount = requester.gender === 'female' ? currentWomen + 1 : currentWomen;
    const totalAfter = host.occupants.length + 1;

    if (newWomenCount > 0 && newWomenCount < rules.minWomen && totalAfter < rules.maxSeats) {
      return {
        isValid: true,
        safetyWarning: `Safety rule: ${rules.minWomen} women required when women board. Currently ${newWomenCount}.`,
      };
    }
  }

  return { isValid: true };
}

// ─── Route Corridor ───────────────────────────────────────────────────────────

export function isRiderOnHostRoute(
  riderDrop: Coordinate,
  hostRouteCorridor: Coordinate[],
  matchRadiusMeters = 400,
): boolean {
  return hostRouteCorridor.some(
    (point) => haversineDistanceM(riderDrop, point) <= matchRadiusMeters,
  );
}

export function haversineDistanceM(a: Coordinate, b: Coordinate): number {
  const R = 6_371_000;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const a2 =
    sinDLat * sinDLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinDLng * sinDLng;
  return R * 2 * Math.atan2(Math.sqrt(a2), Math.sqrt(1 - a2));
}

// ─── Seat Display Helpers ─────────────────────────────────────────────────────

export function getSeatCompositionLabel(
  occupants: { gender: string }[],
  totalSeats: number,
): string {
  const women = occupants.filter((o) => o.gender === 'female').length;
  const men = occupants.filter((o) => o.gender === 'male').length;
  const open = totalSeats - occupants.length;
  const parts: string[] = [];
  if (women > 0) parts.push(`${women}W`);
  if (men > 0) parts.push(`${men}M`);
  if (open > 0) parts.push(`${open} open`);
  return parts.join(' · ');
}

// ─── Ride Code ────────────────────────────────────────────────────────────────

export function generateRideCode(): string {
  return `ZP-${Math.floor(1000 + Math.random() * 9000)}`;
}

// ─── Time Helpers ─────────────────────────────────────────────────────────────

export function minutesUntilDeparture(departureTimestamp: number): number {
  return Math.max(0, Math.round((departureTimestamp - Date.now()) / 60000));
}

export function formatDepartureCountdown(departureTimestamp: number): string {
  const mins = minutesUntilDeparture(departureTimestamp);
  if (mins === 0) return 'Leaving now';
  if (mins < 60) return `${mins}m`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}
