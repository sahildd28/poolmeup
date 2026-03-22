import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { Colors, Spacing, Radius, Shadow, Typography } from '@constants/theme';

interface HostSetupScreenProps {
  onGoLive: () => void;
  onCancel: () => void;
}

type VehicleType = 'car_4' | 'car_7' | 'bike';
type RepeatSchedule = 'once' | 'weekdays' | 'daily';

const DEPARTURE_TIMES = [
  '5:30 PM', '5:45 PM', '6:00 PM', '6:15 PM',
  '6:30 PM', '6:45 PM', '7:00 PM', '7:30 PM',
];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export const HostSetupScreen: React.FC<HostSetupScreenProps> = ({
  onGoLive,
  onCancel,
}) => {
  const [vehicleType, setVehicleType] = useState<VehicleType>('car_4');
  const [departureTime, setDepartureTime] = useState('6:00 PM');
  const [repeatSchedule, setRepeatSchedule] = useState<RepeatSchedule>('weekdays');
  const [selectedDays, setSelectedDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  const [notifyOnRequest, setNotifyOnRequest] = useState(true);
  const [autoAcceptPastRiders, setAutoAcceptPastRiders] = useState(false);
  const [womenSafeMode, setWomenSafeMode] = useState(false);

  const getSafetyRuleText = () => {
    switch (vehicleType) {
      case 'car_4':
        return 'Min 3 women if any women board • Max 5 passengers • Home address never shared';
      case 'car_7':
        return 'Min 4 women if any women board • Max 7 passengers • Home address never shared';
      case 'bike':
        return 'Strictly gender-matched pairs only • Home address never shared';
    }
  };

  const getSeatsAvailable = () => {
    switch (vehicleType) {
      case 'car_4': return 4;
      case 'car_7': return 7;
      case 'bike': return 1;
    }
  };

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleGoLive = () => {
    if (vehicleType === 'bike' && !womenSafeMode) {
      Alert.alert(
        'Bike Safety Check',
        'For 2-wheelers, you can only carry a rider of the same gender.\n\nThis ensures maximum safety for all users.',
        [
          { text: 'Got it', onPress: onGoLive },
        ]
      );
      return;
    }
    Alert.alert(
      '🚗 Going Live!',
      `You'll appear on the Powai IT Park zone map for riders.\n\nDeparture: ${departureTime}\nSeats: ${getSeatsAvailable()}\n\nRiders will only see your route corridor — your home address stays private.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Go Live Now', onPress: onGoLive },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Host a Pool</Text>
          <Text style={styles.headerSub}>Powai IT Park Zone</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Vehicle Type */}
        <Text style={styles.sectionLabel}>VEHICLE TYPE</Text>
        <View style={styles.vehicleGrid}>
          {([
            { key: 'car_4', icon: '🚗', label: 'Car', sub: '4-seater', seats: 4 },
            { key: 'car_7', icon: '🚐', label: 'Car', sub: '7-seater', seats: 7 },
            { key: 'bike', icon: '🏍', label: 'Bike', sub: '2-wheeler', seats: 1 },
          ] as { key: VehicleType; icon: string; label: string; sub: string; seats: number }[]).map(
            (v) => (
              <TouchableOpacity
                key={v.key}
                style={[
                  styles.vehicleCard,
                  vehicleType === v.key && styles.vehicleCardActive,
                ]}
                onPress={() => setVehicleType(v.key)}
              >
                <Text style={styles.vehicleIcon}>{v.icon}</Text>
                <Text
                  style={[
                    styles.vehicleLabel,
                    vehicleType === v.key && styles.vehicleLabelActive,
                  ]}
                >
                  {v.label}
                </Text>
                <Text style={styles.vehicleSub}>{v.sub}</Text>
                <View
                  style={[
                    styles.seatsBadge,
                    vehicleType === v.key && styles.seatsBadgeActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.seatsBadgeText,
                      vehicleType === v.key && styles.seatsBadgeTextActive,
                    ]}
                  >
                    {v.seats} seats
                  </Text>
                </View>
              </TouchableOpacity>
            )
          )}
        </View>

        {/* Safety Rules Banner */}
        <View style={styles.safetyBanner}>
          <View style={styles.safetyBannerRow}>
            <Text style={styles.safetyBannerIcon}>🛡</Text>
            <Text style={styles.safetyBannerTitle}>Safety Rules Applied</Text>
          </View>
          <Text style={styles.safetyBannerText}>{getSafetyRuleText()}</Text>
        </View>

        {/* Departure Time */}
        <Text style={styles.sectionLabel}>DEPARTURE TIME</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.timeScroll}
        >
          {DEPARTURE_TIMES.map((time) => (
            <TouchableOpacity
              key={time}
              style={[
                styles.timeChip,
                departureTime === time && styles.timeChipActive,
              ]}
              onPress={() => setDepartureTime(time)}
            >
              <Text
                style={[
                  styles.timeChipText,
                  departureTime === time && styles.timeChipTextActive,
                ]}
              >
                {time}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Repeat Schedule */}
        <Text style={styles.sectionLabel}>REPEAT SCHEDULE</Text>
        <View style={styles.card}>
          <View style={styles.scheduleRow}>
            {([
              { key: 'once', label: 'Once' },
              { key: 'weekdays', label: 'Weekdays' },
              { key: 'daily', label: 'Daily' },
            ] as { key: RepeatSchedule; label: string }[]).map((s) => (
              <TouchableOpacity
                key={s.key}
                style={[
                  styles.scheduleChip,
                  repeatSchedule === s.key && styles.scheduleChipActive,
                ]}
                onPress={() => setRepeatSchedule(s.key)}
              >
                <Text
                  style={[
                    styles.scheduleChipText,
                    repeatSchedule === s.key && styles.scheduleChipTextActive,
                  ]}
                >
                  {s.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {repeatSchedule !== 'once' && (
            <View style={styles.daysRow}>
              {WEEKDAYS.map((day) => (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayChip,
                    selectedDays.includes(day) && styles.dayChipActive,
                  ]}
                  onPress={() => toggleDay(day)}
                >
                  <Text
                    style={[
                      styles.dayChipText,
                      selectedDays.includes(day) && styles.dayChipTextActive,
                    ]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Route Preview */}
        <Text style={styles.sectionLabel}>YOUR ROUTE (VISIBLE TO ZONE)</Text>
        <View style={styles.card}>
          <View style={styles.routeStep}>
            <View style={styles.routeDotGreen} />
            <View style={styles.routeInfo}>
              <Text style={styles.routeLabel}>Starting Point</Text>
              <Text style={styles.routeValue}>NESCO IT Park Gate 2, Powai</Text>
            </View>
          </View>
          <View style={styles.routeLine} />
          <View style={styles.routeStep}>
            <View style={styles.routeDotAmber} />
            <View style={styles.routeInfo}>
              <Text style={styles.routeLabel}>Route Corridor (shown to riders)</Text>
              <Text style={styles.routeValue}>Western Express Highway</Text>
            </View>
          </View>
          <View style={styles.routeLine} />
          <View style={styles.routeStep}>
            <View style={styles.routeDotRed} />
            <View style={styles.routeInfo}>
              <Text style={styles.routeLabel}>Your Home (always private 🔒)</Text>
              <Text style={[styles.routeValue, { color: Colors.outline }]}>
                Never shared with riders
              </Text>
            </View>
          </View>
        </View>

        {/* Preferences */}
        <Text style={styles.sectionLabel}>PREFERENCES</Text>
        <View style={styles.card}>
          <View style={styles.prefRow}>
            <View style={styles.prefInfo}>
              <Text style={styles.prefTitle}>Notify on new request</Text>
              <Text style={styles.prefSub}>Push notification when a rider requests</Text>
            </View>
            <Switch
              value={notifyOnRequest}
              onValueChange={setNotifyOnRequest}
              trackColor={{
                false: Colors.surfaceContainerHigh,
                true: Colors.primaryContainer,
              }}
              thumbColor={notifyOnRequest ? Colors.primaryFixed : Colors.outline}
            />
          </View>
          <View style={styles.prefDivider} />
          <View style={styles.prefRow}>
            <View style={styles.prefInfo}>
              <Text style={styles.prefTitle}>Auto-accept past riders</Text>
              <Text style={styles.prefSub}>Instantly accept people you've pooled with</Text>
            </View>
            <Switch
              value={autoAcceptPastRiders}
              onValueChange={setAutoAcceptPastRiders}
              trackColor={{
                false: Colors.surfaceContainerHigh,
                true: Colors.primaryContainer,
              }}
              thumbColor={autoAcceptPastRiders ? Colors.primaryFixed : Colors.outline}
            />
          </View>
          {vehicleType === 'bike' && (
            <>
              <View style={styles.prefDivider} />
              <View style={styles.prefRow}>
                <View style={styles.prefInfo}>
                  <Text style={styles.prefTitle}>Women-safe mode</Text>
                  <Text style={styles.prefSub}>Only show to verified women riders</Text>
                </View>
                <Switch
                  value={womenSafeMode}
                  onValueChange={setWomenSafeMode}
                  trackColor={{
                    false: Colors.surfaceContainerHigh,
                    true: '#ec4899',
                  }}
                  thumbColor={womenSafeMode ? '#fce7f3' : Colors.outline}
                />
              </View>
            </>
          )}
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Pool Summary</Text>
          <View style={styles.summaryGrid}>
            {[
              { label: 'Vehicle', value: vehicleType === 'bike' ? '🏍 Bike' : vehicleType === 'car_7' ? '🚐 7-seater' : '🚗 4-seater' },
              { label: 'Departure', value: departureTime },
              { label: 'Seats', value: `${getSeatsAvailable()} total` },
              { label: 'Schedule', value: repeatSchedule === 'weekdays' ? `${selectedDays.length} days/wk` : repeatSchedule },
            ].map((item) => (
              <View key={item.label} style={styles.summaryItem}>
                <Text style={styles.summaryItemLabel}>{item.label}</Text>
                <Text style={styles.summaryItemValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Go Live Button */}
        <TouchableOpacity
          style={styles.goLiveBtn}
          onPress={handleGoLive}
          activeOpacity={0.85}
        >
          <Text style={styles.goLiveIcon}>🟢</Text>
          <Text style={styles.goLiveBtnText}>GO LIVE — START HOSTING</Text>
        </TouchableOpacity>
        <Text style={styles.goLiveNote}>
          You'll appear on the zone map 15 min before departure
        </Text>

        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.outlineVariant,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 28, color: Colors.onSurface, lineHeight: 32 },
  headerTitle: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 18,
    color: Colors.onSurface,
    textAlign: 'center',
  },
  headerSub: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  scroll: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg },
  sectionLabel: {
    fontFamily: Typography.label,
    fontSize: 10,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    letterSpacing: 1.2,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  vehicleGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  vehicleCard: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    gap: 3,
  },
  vehicleCardActive: {
    borderColor: Colors.primaryContainer,
    borderWidth: 2,
    backgroundColor: '#f0fdf4',
  },
  vehicleIcon: { fontSize: 26, marginBottom: 2 },
  vehicleLabel: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 13,
    color: Colors.onSurfaceVariant,
  },
  vehicleLabelActive: { color: Colors.primaryContainer },
  vehicleSub: {
    fontFamily: Typography.body,
    fontSize: 10,
    color: Colors.outline,
  },
  seatsBadge: {
    marginTop: 4,
    backgroundColor: Colors.surfaceContainerLow,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  seatsBadgeActive: { backgroundColor: Colors.primaryContainer + '30' },
  seatsBadgeText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.outline,
  },
  seatsBadgeTextActive: { color: Colors.primaryContainer },
  safetyBanner: {
    backgroundColor: '#f0fdf4',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 0.5,
    borderColor: Colors.tertiaryFixedDim + '60',
    marginBottom: Spacing.lg,
  },
  safetyBannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 6,
  },
  safetyBannerIcon: { fontSize: 16 },
  safetyBannerTitle: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.tertiaryContainer,
    letterSpacing: 0.5,
  },
  safetyBannerText: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.tertiary,
    lineHeight: 18,
  },
  timeScroll: { marginBottom: Spacing.lg },
  timeChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceContainerLowest,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    marginRight: Spacing.sm,
  },
  timeChipActive: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  timeChipText: {
    fontFamily: Typography.label,
    fontSize: 13,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  timeChipTextActive: { color: Colors.onPrimary },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    marginBottom: Spacing.lg,
    ...Shadow.sm,
  },
  scheduleRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  scheduleChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  scheduleChipActive: {
    backgroundColor: Colors.secondaryFixed,
    borderColor: Colors.secondary,
  },
  scheduleChipText: {
    fontFamily: Typography.label,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  scheduleChipTextActive: { color: Colors.secondary },
  daysRow: { flexDirection: 'row', gap: 6 },
  dayChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  dayChipActive: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  dayChipText: {
    fontFamily: Typography.label,
    fontSize: 10,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
  },
  dayChipTextActive: { color: Colors.onPrimary },
  routeStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  routeDotGreen: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.tertiaryFixedDim,
    flexShrink: 0,
  },
  routeDotAmber: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.warning,
    flexShrink: 0,
  },
  routeDotRed: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.error,
    flexShrink: 0,
  },
  routeLine: {
    marginLeft: 5,
    width: 2,
    height: 20,
    backgroundColor: Colors.outlineVariant,
    marginVertical: 4,
  },
  routeInfo: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.sm,
    padding: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  routeLabel: {
    fontFamily: Typography.label,
    fontSize: 10,
    color: Colors.outline,
    marginBottom: 2,
  },
  routeValue: {
    fontFamily: Typography.body,
    fontWeight: '600',
    fontSize: 13,
    color: Colors.onSurface,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.lg,
  },
  prefInfo: { flex: 1 },
  prefTitle: {
    fontFamily: Typography.body,
    fontWeight: '600',
    fontSize: 13,
    color: Colors.onSurface,
  },
  prefSub: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.outline,
    marginTop: 2,
  },
  prefDivider: {
    height: 0.5,
    backgroundColor: Colors.outlineVariant,
    marginVertical: Spacing.md,
  },
  summaryCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  summaryTitle: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 15,
    color: Colors.onPrimary,
    marginBottom: Spacing.lg,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  summaryItem: {
    width: '47%',
    backgroundColor: Colors.primaryContainer + '70',
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.onPrimaryContainer + '30',
  },
  summaryItemLabel: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  summaryItemValue: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onPrimary,
  },
  goLiveBtn: {
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.sm,
    ...Shadow.md,
  },
  goLiveIcon: { fontSize: 18 },
  goLiveBtnText: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 15,
    color: Colors.onPrimary,
    letterSpacing: 1,
  },
  goLiveNote: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.outline,
    textAlign: 'center',
  },
});
