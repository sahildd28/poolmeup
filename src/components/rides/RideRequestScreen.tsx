import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Alert,
} from 'react-native';
import { Colors, Spacing, Radius, Shadow, Typography } from '@constants/theme';
import { Host } from '@/types/models';

type RequestStep = 'details' | 'confirm' | 'waiting' | 'accepted' | 'declined';

interface RideRequestScreenProps {
  host: Host;
  onBack: () => void;
  onConfirmed: () => void;
}

const StepIndicator: React.FC<{ step: RequestStep }> = ({ step }) => {
  const steps: RequestStep[] = ['details', 'confirm', 'waiting'];
  const currentIndex = steps.indexOf(step);
  return (
    <View style={stepStyles.row}>
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <View
            style={[
              stepStyles.dot,
              i <= currentIndex ? stepStyles.dotActive : stepStyles.dotInactive,
            ]}
          />
          {i < steps.length - 1 && (
            <View
              style={[
                stepStyles.line,
                i < currentIndex ? stepStyles.lineActive : stepStyles.lineInactive,
              ]}
            />
          )}
        </React.Fragment>
      ))}
    </View>
  );
};

const stepStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xl },
  dot: { width: 10, height: 10, borderRadius: 5 },
  dotActive: { backgroundColor: Colors.primaryContainer },
  dotInactive: { backgroundColor: Colors.outlineVariant },
  line: { flex: 1, height: 2, marginHorizontal: 4 },
  lineActive: { backgroundColor: Colors.primaryContainer },
  lineInactive: { backgroundColor: Colors.outlineVariant },
});

export const RideRequestScreen: React.FC<RideRequestScreenProps> = ({
  host,
  onBack,
  onConfirmed,
}) => {
  const [step, setStep] = useState<RequestStep>('details');
  const [isWomenSafetyChecked, setIsWomenSafetyChecked] = useState(false);

  const handleRequestSeat = () => {
    setStep('confirm');
  };

  const handleConfirm = () => {
    setStep('waiting');
    // Simulate host response after 3 seconds
    setTimeout(() => {
      setStep('accepted');
    }, 3000);
  };

  const handleDeclinedRetry = () => {
    setStep('details');
  };

  if (step === 'waiting') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.waitingScreen}>
          <View style={styles.waitingPulse}>
            <View style={styles.waitingPulseInner}>
              <Text style={styles.waitingEmoji}>🕐</Text>
            </View>
          </View>
          <Text style={styles.waitingTitle}>Request Sent!</Text>
          <Text style={styles.waitingSubtitle}>
            Waiting for {host.user.name} to accept...
          </Text>
          <View style={styles.waitingHostCard}>
            <View style={styles.waitingAvatar}>
              <Text style={styles.waitingAvatarText}>{host.user.initials}</Text>
            </View>
            <View>
              <Text style={styles.waitingHostName}>{host.user.name}</Text>
              <Text style={styles.waitingHostSub}>
                {host.vehicleModel} · Leaves {host.departureTime}
              </Text>
            </View>
          </View>
          <Text style={styles.waitingNote}>
            You'll get a push notification once accepted
          </Text>
          <TouchableOpacity style={styles.cancelWaitBtn} onPress={onBack}>
            <Text style={styles.cancelWaitText}>Cancel Request</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (step === 'accepted') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.acceptedScreen}>
          <View style={styles.acceptedIcon}>
            <Text style={{ fontSize: 48 }}>✅</Text>
          </View>
          <Text style={styles.acceptedTitle}>You're In!</Text>
          <Text style={styles.acceptedSub}>
            {host.user.name} accepted your request
          </Text>

          <View style={styles.acceptedCard}>
            <View style={styles.acceptedRow}>
              <Text style={styles.acceptedLabel}>Host</Text>
              <Text style={styles.acceptedValue}>{host.user.name}</Text>
            </View>
            <View style={styles.acceptedDivider} />
            <View style={styles.acceptedRow}>
              <Text style={styles.acceptedLabel}>Vehicle</Text>
              <Text style={styles.acceptedValue}>{host.vehicleModel}</Text>
            </View>
            <View style={styles.acceptedDivider} />
            <View style={styles.acceptedRow}>
              <Text style={styles.acceptedLabel}>Departure</Text>
              <Text style={styles.acceptedValue}>{host.departureTime}</Text>
            </View>
            <View style={styles.acceptedDivider} />
            <View style={styles.acceptedRow}>
              <Text style={styles.acceptedLabel}>Drop Zone</Text>
              <Text style={[styles.acceptedValue, { flex: 1, textAlign: 'right' }]}>
                {host.dropZone}
              </Text>
            </View>
          </View>

          <View style={styles.safetyNotice}>
            <Text style={styles.safetyNoticeIcon}>🛡</Text>
            <Text style={styles.safetyNoticeText}>
              Share this ride code with someone you trust:{' '}
              <Text style={{ fontWeight: '700', color: Colors.primary }}>
                ZP-{Math.floor(Math.random() * 9000) + 1000}
              </Text>
            </Text>
          </View>

          <TouchableOpacity
            style={styles.doneBtn}
            onPress={onConfirmed}
            activeOpacity={0.85}
          >
            <Text style={styles.doneBtnText}>Done</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {step === 'details' ? 'Pool Details' : 'Confirm Request'}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {step !== 'details' && <StepIndicator step={step} />}

        {/* Host Profile */}
        <View style={styles.hostProfileCard}>
          <View style={styles.hostProfileRow}>
            <View style={styles.hostAvatar}>
              <Text style={styles.hostAvatarText}>{host.user.initials}</Text>
              <View style={styles.ratingBadge}>
                <Text style={styles.ratingBadgeText}>★ {host.rating}</Text>
              </View>
            </View>
            <View style={styles.hostInfo}>
              <Text style={styles.hostName}>{host.user.name}</Text>
              <Text style={styles.hostCompany}>
                {host.user.company} · {host.user.designation}
              </Text>
              <View style={styles.hostStatsRow}>
                <View style={styles.hostStatChip}>
                  <Text style={styles.hostStatText}>
                    {host.vehicleType === 'car' ? '🚗' : '🏍'} {host.vehicleModel}
                  </Text>
                </View>
                <View style={styles.hostStatChip}>
                  <Text style={styles.hostStatText}>
                    {host.availableSeats} seats left
                  </Text>
                </View>
                {host.isNearRoute && (
                  <View style={[styles.hostStatChip, styles.nearRoutePill]}>
                    <Text style={[styles.hostStatText, { color: Colors.tertiaryContainer }]}>
                      Near Route
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </View>

        {/* Seat Composition */}
        <Text style={styles.sectionLabel}>CURRENT SEAT COMPOSITION</Text>
        <View style={styles.card}>
          <View style={styles.seatsRow}>
            {Array.from({ length: host.totalSeats }).map((_, i) => {
              const occupant = host.occupants[i];
              return (
                <View
                  key={i}
                  style={[
                    styles.seatDot,
                    occupant
                      ? occupant.gender === 'female'
                        ? styles.seatFemale
                        : styles.seatMale
                      : styles.seatEmpty,
                  ]}
                >
                  <Text style={styles.seatDotText}>
                    {occupant
                      ? occupant.gender === 'female'
                        ? 'W'
                        : 'M'
                      : '+'}
                  </Text>
                </View>
              );
            })}
          </View>
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#dbeafe' }]} />
              <Text style={styles.legendText}>Male</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#fce7f3' }]} />
              <Text style={styles.legendText}>Female</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { borderWidth: 1.5, borderColor: Colors.outline, borderStyle: 'dashed' }]} />
              <Text style={styles.legendText}>Open</Text>
            </View>
          </View>

          {host.isWomenOnly && (
            <View style={styles.womenOnlyNotice}>
              <Text style={styles.womenOnlyNoticeText}>
                👩 This pool is women-only verified
              </Text>
            </View>
          )}
        </View>

        {/* Drop Zone */}
        <Text style={styles.sectionLabel}>DROP ZONE (APPROX.)</Text>
        <View style={styles.dropZoneCard}>
          <View style={styles.dropZoneRow}>
            <Text style={styles.dropZoneIcon}>📍</Text>
            <View style={styles.dropZoneInfo}>
              <Text style={styles.dropZoneValue}>{host.dropZone}</Text>
              <Text style={styles.dropZoneNote}>
                Host's home address is never shared — only the drop corridor on their route
              </Text>
            </View>
          </View>
        </View>

        {/* Departure */}
        <Text style={styles.sectionLabel}>DEPARTURE</Text>
        <View style={[styles.card, { flexDirection: 'row', gap: Spacing.md }]}>
          <View style={styles.depItem}>
            <Text style={styles.depIcon}>🕐</Text>
            <Text style={styles.depLabel}>Time</Text>
            <Text style={styles.depValue}>{host.departureTime}</Text>
          </View>
          <View style={styles.depDivider} />
          <View style={styles.depItem}>
            <Text style={styles.depIcon}>📅</Text>
            <Text style={styles.depLabel}>Day</Text>
            <Text style={styles.depValue}>Today</Text>
          </View>
          <View style={styles.depDivider} />
          <View style={styles.depItem}>
            <Text style={styles.depIcon}>📍</Text>
            <Text style={styles.depLabel}>Start</Text>
            <Text style={styles.depValue}>Gate 2</Text>
          </View>
        </View>

        {step === 'confirm' && (
          <>
            {/* Safety Checklist */}
            <Text style={styles.sectionLabel}>SAFETY CHECKLIST</Text>
            <View style={styles.card}>
              {[
                "I'll share this ride code with a contact",
                "I understand the drop is near the main road only",
                "I agree to ZonePool community guidelines",
              ].map((item, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.checkItem}
                  onPress={() => setIsWomenSafetyChecked(!isWomenSafetyChecked)}
                >
                  <View style={[styles.checkbox, isWomenSafetyChecked && styles.checkboxChecked]}>
                    {isWomenSafetyChecked && <Text style={styles.checkboxTick}>✓</Text>}
                  </View>
                  <Text style={styles.checkItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Emergency Contact Reminder */}
            <View style={styles.emergencyBanner}>
              <Text style={styles.emergencyIcon}>🚨</Text>
              <View style={styles.emergencyInfo}>
                <Text style={styles.emergencyTitle}>Emergency Contact Active</Text>
                <Text style={styles.emergencyText}>
                  Your 2 contacts will be notified when your ride starts
                </Text>
              </View>
            </View>
          </>
        )}

        {/* CTA */}
        {step === 'details' ? (
          <TouchableOpacity
            style={[styles.requestBtn, host.isWomenOnly && styles.requestBtnWomen]}
            onPress={handleRequestSeat}
            activeOpacity={0.85}
          >
            <Text style={styles.requestBtnText}>Request This Seat</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.confirmBtn}
            onPress={handleConfirm}
            activeOpacity={0.85}
          >
            <Text style={styles.confirmBtnText}>Confirm & Send Request</Text>
          </TouchableOpacity>
        )}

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
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.outlineVariant,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 28, color: Colors.onSurface, lineHeight: 32 },
  headerTitle: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 17,
    color: Colors.onSurface,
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
  hostProfileCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  hostProfileRow: { flexDirection: 'row', gap: Spacing.lg, alignItems: 'flex-start' },
  hostAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  hostAvatarText: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 18,
    color: Colors.secondary,
  },
  ratingBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: Colors.tertiaryFixedDim,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.background,
  },
  ratingBadgeText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.tertiary,
  },
  hostInfo: { flex: 1 },
  hostName: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 18,
    color: Colors.onSurface,
    marginBottom: 3,
  },
  hostCompany: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginBottom: Spacing.sm,
  },
  hostStatsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  hostStatChip: {
    backgroundColor: Colors.surfaceContainerLow,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  nearRoutePill: {
    backgroundColor: Colors.tertiaryContainer + '30',
    borderColor: Colors.tertiaryFixedDim,
  },
  hostStatText: {
    fontFamily: Typography.label,
    fontSize: 10,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  seatsRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: Spacing.md },
  seatDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seatMale: { backgroundColor: '#dbeafe' },
  seatFemale: { backgroundColor: '#fce7f3' },
  seatEmpty: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.outline,
    backgroundColor: Colors.surfaceContainerLow,
  },
  seatDotText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  legendRow: { flexDirection: 'row', gap: Spacing.lg },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: {
    fontFamily: Typography.label,
    fontSize: 10,
    color: Colors.outline,
  },
  womenOnlyNotice: {
    marginTop: Spacing.md,
    backgroundColor: '#fce7f3',
    borderRadius: Radius.sm,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  womenOnlyNoticeText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: '#9d174d',
  },
  dropZoneCard: {
    backgroundColor: '#fffbeb',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 0.5,
    borderColor: '#fde68a',
  },
  dropZoneRow: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  dropZoneIcon: { fontSize: 20 },
  dropZoneInfo: { flex: 1 },
  dropZoneValue: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  dropZoneNote: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    lineHeight: 17,
  },
  depItem: { flex: 1, alignItems: 'center', gap: 3 },
  depDivider: {
    width: 0.5,
    backgroundColor: Colors.outlineVariant,
    alignSelf: 'stretch',
    marginVertical: 4,
  },
  depIcon: { fontSize: 20 },
  depLabel: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.outline,
    letterSpacing: 0.5,
  },
  depValue: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 13,
    color: Colors.onSurface,
    textAlign: 'center',
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  checkboxTick: {
    fontSize: 11,
    color: Colors.onPrimary,
    fontWeight: '700',
  },
  checkItemText: {
    fontFamily: Typography.body,
    fontSize: 13,
    color: Colors.onSurface,
    flex: 1,
    lineHeight: 18,
  },
  emergencyBanner: {
    flexDirection: 'row',
    gap: Spacing.md,
    backgroundColor: Colors.errorContainer + '50',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 0.5,
    borderColor: Colors.error + '30',
    marginTop: Spacing.md,
    alignItems: 'flex-start',
  },
  emergencyIcon: { fontSize: 20 },
  emergencyInfo: { flex: 1 },
  emergencyTitle: {
    fontFamily: Typography.label,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.error,
    marginBottom: 3,
  },
  emergencyText: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    lineHeight: 17,
  },
  requestBtn: {
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
    marginTop: Spacing.xl,
    ...Shadow.sm,
  },
  requestBtnWomen: { backgroundColor: '#ec4899' },
  requestBtnText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 15,
    color: Colors.onPrimary,
  },
  confirmBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
    marginTop: Spacing.xl,
    ...Shadow.md,
  },
  confirmBtnText: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 15,
    color: Colors.onPrimary,
  },
  // Waiting screen
  waitingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxxl,
    gap: Spacing.lg,
  },
  waitingPulse: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primaryContainer + '30',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  waitingPulseInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primaryContainer + '60',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waitingEmoji: { fontSize: 32 },
  waitingTitle: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 26,
    color: Colors.onSurface,
  },
  waitingSubtitle: {
    fontFamily: Typography.body,
    fontSize: 15,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  waitingHostCard: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    width: '100%',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  waitingAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waitingAvatarText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.secondary,
  },
  waitingHostName: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 15,
    color: Colors.onSurface,
  },
  waitingHostSub: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  waitingNote: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.outline,
    textAlign: 'center',
  },
  cancelWaitBtn: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xxl,
    borderRadius: Radius.lg,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    marginTop: Spacing.md,
  },
  cancelWaitText: {
    fontFamily: Typography.label,
    fontSize: 13,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  // Accepted screen
  acceptedScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.lg,
  },
  acceptedIcon: { marginBottom: Spacing.md },
  acceptedTitle: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 30,
    color: Colors.onSurface,
  },
  acceptedSub: {
    fontFamily: Typography.body,
    fontSize: 15,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  acceptedCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    width: '100%',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  acceptedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  acceptedDivider: {
    height: 0.5,
    backgroundColor: Colors.outlineVariant,
  },
  acceptedLabel: {
    fontFamily: Typography.label,
    fontSize: 12,
    color: Colors.outline,
  },
  acceptedValue: {
    fontFamily: Typography.body,
    fontWeight: '700',
    fontSize: 13,
    color: Colors.onSurface,
  },
  safetyNotice: {
    flexDirection: 'row',
    gap: Spacing.md,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    width: '100%',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    alignItems: 'flex-start',
  },
  safetyNoticeIcon: { fontSize: 18 },
  safetyNoticeText: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    flex: 1,
    lineHeight: 18,
  },
  doneBtn: {
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.xxxl,
    alignItems: 'center',
    width: '100%',
    ...Shadow.sm,
  },
  doneBtnText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 15,
    color: Colors.onPrimary,
  },
});
