import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Colors, Spacing, Radius, Shadow, Typography } from '@constants/theme';
import { rideHistory } from '@constants/mockData';

type TabFilter = 'all' | 'hosting' | 'riding';

interface MyRidesScreenProps {}

export const MyRidesScreen: React.FC<MyRidesScreenProps> = () => {
  const [filter, setFilter] = useState<TabFilter>('all');

  const filtered = rideHistory.filter((r) => {
    if (filter === 'hosting') return r.wasHost;
    if (filter === 'riding') return !r.wasHost;
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.screenTitle}>My Rides</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterBtnText}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Stats summary */}
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{rideHistory.length}</Text>
          <Text style={styles.statLbl}>Total</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{rideHistory.filter((r) => r.wasHost).length}</Text>
          <Text style={styles.statLbl}>Hosted</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{rideHistory.filter((r) => !r.wasHost).length}</Text>
          <Text style={styles.statLbl}>Rode</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum} style={{ color: Colors.tertiaryFixedDim }}>
            ₹{rideHistory.reduce((s, r) => s + (r.amount || 0), 0)}
          </Text>
          <Text style={styles.statLbl}>Saved</Text>
        </View>
      </View>

      {/* Filter chips */}
      <View style={styles.chipRow}>
        {([
          { key: 'all', label: 'All Rides' },
          { key: 'hosting', label: '🚗 I Hosted' },
          { key: 'riding', label: '🪑 I Rode' },
        ] as { key: TabFilter; label: string }[]).map((chip) => (
          <TouchableOpacity
            key={chip.key}
            style={[styles.chip, filter === chip.key && styles.chipActive]}
            onPress={() => setFilter(chip.key)}
          >
            <Text style={[styles.chipText, filter === chip.key && styles.chipTextActive]}>
              {chip.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🚗</Text>
            <Text style={styles.emptyTitle}>No rides yet</Text>
            <Text style={styles.emptyText}>
              Your pooling history will appear here.
            </Text>
          </View>
        )}

        {filtered.map((ride) => (
          <TouchableOpacity key={ride.id} style={styles.rideCard} activeOpacity={0.8}>
            {/* Role badge */}
            <View style={styles.rideCardTop}>
              <View
                style={[
                  styles.roleBadge,
                  ride.wasHost ? styles.roleBadgeHost : styles.roleBadgeRider,
                ]}
              >
                <Text style={styles.roleBadgeText}>
                  {ride.wasHost ? '🚗 Hosted' : '🪑 Rode'}
                </Text>
              </View>
              <Text style={styles.rideStatus}>{ride.status.toUpperCase()}</Text>
            </View>

            <View style={styles.rideMain}>
              {/* Date */}
              <View style={styles.dateBadge}>
                <Text style={styles.dateMonth}>{ride.monthLabel}</Text>
                <Text style={styles.dateDay}>{ride.dateLabel}</Text>
              </View>

              {/* Info */}
              <View style={styles.rideInfo}>
                <Text style={styles.rideTitle}>{ride.title}</Text>
                <View style={styles.partnerRow}>
                  <Text style={styles.partnerIcon}>👤</Text>
                  <Text style={styles.partnerName}>{ride.partnerName}</Text>
                </View>
                <View style={styles.dropRow}>
                  <Text style={styles.dropIcon}>📍</Text>
                  <Text style={styles.dropText}>{ride.dropLocation}</Text>
                </View>
              </View>

              {/* Amount + Rating */}
              <View style={styles.rideRight}>
                {ride.amount !== undefined && (
                  <Text
                    style={[
                      styles.amount,
                      ride.wasHost
                        ? styles.amountHost
                        : styles.amountRider,
                    ]}
                  >
                    ₹{ride.amount}
                  </Text>
                )}
                {ride.rating && (
                  <View style={styles.ratingPill}>
                    <Text style={styles.ratingPillText}>⭐ {ride.rating}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  screenTitle: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 24,
    color: '#1A4175',
    letterSpacing: -0.3,
  },
  filterBtn: { padding: Spacing.sm },
  filterBtnText: { fontSize: 20 },
  statsBar: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceContainerLowest,
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statDivider: { width: 0.5, backgroundColor: Colors.outlineVariant },
  statNum: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 20,
    color: Colors.onSurface,
  },
  statLbl: {
    fontFamily: Typography.label,
    fontSize: 10,
    color: Colors.outline,
    marginTop: 2,
    letterSpacing: 0.3,
  },
  chipRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceContainerLow,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  chipActive: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  chipText: {
    fontFamily: Typography.label,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  chipTextActive: { color: Colors.onPrimary },
  list: { paddingHorizontal: Spacing.lg },
  rideCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  rideCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  roleBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  roleBadgeHost: { backgroundColor: Colors.primaryContainer + '30' },
  roleBadgeRider: { backgroundColor: Colors.secondaryFixed },
  roleBadgeText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
  },
  rideStatus: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.tertiaryContainer,
    letterSpacing: 0.5,
  },
  rideMain: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  dateBadge: {
    width: 46,
    height: 46,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  dateMonth: {
    fontFamily: Typography.label,
    fontSize: 8,
    fontWeight: '700',
    color: Colors.outline,
    letterSpacing: 0.5,
  },
  dateDay: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 18,
    color: Colors.onSurface,
    lineHeight: 20,
  },
  rideInfo: { flex: 1 },
  rideTitle: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  partnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 2,
  },
  partnerIcon: { fontSize: 11 },
  partnerName: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
  dropRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  dropIcon: { fontSize: 11 },
  dropText: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.outline,
  },
  rideRight: { alignItems: 'flex-end', gap: 4 },
  amount: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 15,
  },
  amountHost: { color: Colors.tertiaryFixedDim },
  amountRider: { color: Colors.outline },
  ratingPill: {
    backgroundColor: Colors.tertiaryFixedDim + '30',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  ratingPillText: {
    fontFamily: Typography.label,
    fontSize: 10,
    fontWeight: '700',
    color: Colors.tertiary,
  },
  empty: { alignItems: 'center', paddingVertical: 60, gap: Spacing.md },
  emptyIcon: { fontSize: 48 },
  emptyTitle: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 18,
    color: Colors.onSurface,
  },
  emptyText: {
    fontFamily: Typography.body,
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
});
