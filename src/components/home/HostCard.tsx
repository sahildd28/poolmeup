import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '@constants/theme';
import { Host } from '@/types/models';
import { Avatar } from '@components/common/Avatar';
import { Badge } from '@components/common/Badge';

interface HostCardProps {
  host: Host;
  onRequest?: (host: Host) => void;
  compact?: boolean;
}

const SeatDot: React.FC<{ gender?: string; filled: boolean }> = ({ gender, filled }) => (
  <View style={[
    sd.dot,
    filled
      ? gender === 'female' ? sd.female : sd.male
      : sd.empty,
  ]}>
    <Text style={sd.txt}>{filled ? (gender === 'female' ? 'W' : 'M') : '+'}</Text>
  </View>
);

const sd = StyleSheet.create({
  dot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 4 },
  male: { backgroundColor: '#dbeafe' },
  female: { backgroundColor: '#fce7f3' },
  empty: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: Colors.outline, backgroundColor: Colors.surfaceContainerLow },
  txt: { fontFamily: Typography.label, fontSize: 10, fontWeight: '700', color: Colors.onSurface },
});

export const HostCard: React.FC<HostCardProps> = ({ host, onRequest, compact = false }) => {
  const handleRequest = () =>
    onRequest
      ? onRequest(host)
      : Alert.alert('Request Sent', `Request sent to ${host.user.name}`);

  const getBadgeVariant = () => {
    if (host.isWomenOnly) return 'women' as const;
    if (host.isNearRoute) return 'primary' as const;
    return 'neutral' as const;
  };

  const getBadgeLabel = () => {
    if (host.isWomenOnly) return 'WOMEN ONLY';
    if (host.isNearRoute) return 'NEAR YOUR ROUTE';
    return host.distanceAway ?? host.departureTime;
  };

  if (compact) {
    return (
      <View style={[s.card, { flexDirection: 'row', alignItems: 'center', gap: Spacing.md }]}>
        <Avatar initials={host.user.initials} size={40} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
            <Text style={s.name}>{host.user.name}</Text>
            <Badge label={`★ ${host.rating}`} variant="success" />
          </View>
          <Text style={s.sub}>{host.user.company} · {host.vehicleType === 'bike' ? '🏍' : '🚗'} {host.vehicleModel} · {host.availableSeats} seats</Text>
          <Text style={[s.sub, { color: Colors.secondary }]}>📍 {host.dropZone}</Text>
        </View>
        <TouchableOpacity
          style={[s.reqBtnSm, host.isWomenOnly && { backgroundColor: Colors.womenAccent }]}
          onPress={handleRequest}
        >
          <Text style={s.reqBtnSmText}>Request</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const seats = Array.from({ length: host.totalSeats }, (_, i) => {
    const occ = host.occupants[i];
    return { filled: !!occ, gender: occ?.gender };
  });

  return (
    <View style={s.card}>
      {/* Header */}
      <View style={s.headerRow}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: Spacing.md }}>
          <View style={{ position: 'relative' }}>
            <Avatar initials={host.user.initials} size={48} />
            <View style={s.ratingPin}>
              <Text style={s.ratingPinText}>{host.rating.toFixed(1)}</Text>
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.name}>{host.user.name}</Text>
            <Text style={s.sub}>{host.user.company} · {host.vehicleType === 'bike' ? '🏍' : '🚗'} {host.vehicleModel}</Text>
          </View>
        </View>
        <Badge label={getBadgeLabel()} variant={getBadgeVariant()} />
      </View>

      {/* Seat composition */}
      <View style={s.seatRow}>
        {seats.map((seat, i) => (
          <SeatDot key={i} filled={seat.filled} gender={seat.gender} />
        ))}
        <Text style={s.seatsLeft}>{host.availableSeats} open</Text>
      </View>

      {/* Drop zone */}
      <View style={s.dropRow}>
        <Text style={s.dropIcon}>📍</Text>
        <Text style={s.dropLabel}>Dropping at: </Text>
        <Text style={s.dropValue} numberOfLines={1}>{host.dropZone}</Text>
      </View>
      <Text style={s.dropNote}>Exact home address is always private</Text>

      {/* CTA */}
      <TouchableOpacity
        style={[s.reqBtn, host.isWomenOnly && { backgroundColor: Colors.womenAccent }]}
        onPress={handleRequest}
        activeOpacity={0.85}
      >
        <Text style={s.reqBtnText}>Request This Pool</Text>
      </TouchableOpacity>
    </View>
  );
};

const s = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.md },
  name: { fontFamily: Typography.headline, fontWeight: '700', fontSize: 15, color: Colors.onSurface },
  sub: { fontFamily: Typography.body, fontSize: 12, color: Colors.onSurfaceVariant, marginTop: 2 },
  ratingPin: { position: 'absolute', bottom: -4, right: -4, backgroundColor: Colors.tertiaryFixedDim, paddingHorizontal: 5, paddingVertical: 2, borderRadius: Radius.full, borderWidth: 1.5, borderColor: Colors.background },
  ratingPinText: { fontFamily: Typography.label, fontSize: 9, fontWeight: '700', color: Colors.tertiary },
  seatRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfaceContainerLow, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.md, borderWidth: 0.5, borderColor: Colors.outlineVariant },
  seatsLeft: { fontFamily: Typography.label, fontSize: 10, color: Colors.outline, marginLeft: Spacing.sm },
  dropRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fffbeb', borderRadius: Radius.sm, padding: Spacing.md, borderWidth: 0.5, borderColor: '#fde68a', marginBottom: 4 },
  dropIcon: { fontSize: 14, marginRight: 4 },
  dropLabel: { fontFamily: Typography.body, fontSize: 12, color: Colors.onSurfaceVariant },
  dropValue: { fontFamily: Typography.body, fontSize: 12, fontWeight: '700', color: Colors.onSurface, flex: 1 },
  dropNote: { fontFamily: Typography.body, fontSize: 10, color: Colors.outline, marginBottom: Spacing.md, marginLeft: 4 },
  reqBtn: { backgroundColor: Colors.primaryContainer, borderRadius: Radius.md, paddingVertical: 13, alignItems: 'center' },
  reqBtnText: { fontFamily: Typography.headline, fontWeight: '700', fontSize: 14, color: Colors.onPrimary },
  reqBtnSm: { backgroundColor: Colors.primaryContainer, borderRadius: Radius.sm, paddingVertical: 8, paddingHorizontal: 12 },
  reqBtnSmText: { fontFamily: Typography.label, fontSize: 11, fontWeight: '700', color: Colors.onPrimary },
});
