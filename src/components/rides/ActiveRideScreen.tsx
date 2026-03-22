import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Colors, Spacing, Radius, Shadow, Typography } from '@constants/theme';

interface ActiveRideScreenProps {
  hostName: string;
  hostInitials: string;
  hostVehicle: string;
  dropZone: string;
  departureTime: string;
  rideCode: string;
  onEndRide: () => void;
}

export const ActiveRideScreen: React.FC<ActiveRideScreenProps> = ({
  hostName,
  hostInitials,
  hostVehicle,
  dropZone,
  departureTime,
  rideCode,
  onEndRide,
}) => {
  const [elapsedMinutes, setElapsedMinutes] = useState(0);
  const [phase, setPhase] = useState<'waiting' | 'inTransit' | 'nearDrop'>('waiting');

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedMinutes((prev) => {
        const next = prev + 1;
        if (next >= 3 && next < 15) setPhase('inTransit');
        if (next >= 15) setPhase('nearDrop');
        return next;
      });
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSOS = () => {
    Alert.alert(
      '🚨 Emergency SOS',
      'This will immediately:\n• Alert your 2 emergency contacts\n• Share your live location\n• Notify ZonePool safety team',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send SOS',
          style: 'destructive',
          onPress: () => Alert.alert('SOS Sent', 'Your contacts and ZonePool have been notified.'),
        },
      ]
    );
  };

  const handleEndRide = () => {
    Alert.alert('End Ride', 'Confirm you have reached your drop zone?', [
      { text: 'Not yet', style: 'cancel' },
      { text: 'Yes, End Ride', onPress: onEndRide },
    ]);
  };

  const phaseConfig = {
    waiting: { label: 'Waiting at pickup', color: Colors.warning, icon: '⏳' },
    inTransit: { label: 'In transit', color: Colors.tertiaryFixedDim, icon: '🚗' },
    nearDrop: { label: 'Near drop zone', color: Colors.secondary, icon: '📍' },
  };

  const current = phaseConfig[phase];

  return (
    <SafeAreaView style={styles.safe}>
      {/* Map placeholder */}
      <View style={styles.mapArea}>
        <View style={styles.mapGrid}>
          {Array.from({ length: 20 }).map((_, i) => (
            <View key={i} style={styles.mapCell} />
          ))}
        </View>
        {/* Moving car dot */}
        <View style={styles.carDot}>
          <Text style={styles.carDotIcon}>🚗</Text>
        </View>
        {/* Drop pin */}
        <View style={styles.dropPin}>
          <Text style={styles.dropPinIcon}>📍</Text>
          <View style={styles.dropPinLabel}>
            <Text style={styles.dropPinText}>Drop</Text>
          </View>
        </View>

        {/* Ride code badge */}
        <View style={styles.rideCodeBadge}>
          <Text style={styles.rideCodeLabel}>RIDE CODE</Text>
          <Text style={styles.rideCodeValue}>{rideCode}</Text>
        </View>
      </View>

      {/* Bottom panel */}
      <View style={styles.panel}>
        <View style={styles.pullBar} />

        {/* Status */}
        <View style={[styles.statusBanner, { borderColor: current.color + '40', backgroundColor: current.color + '12' }]}>
          <Text style={styles.statusIcon}>{current.icon}</Text>
          <Text style={[styles.statusText, { color: current.color }]}>{current.label}</Text>
          <Text style={styles.elapsedText}>{elapsedMinutes}m elapsed</Text>
        </View>

        {/* Host info */}
        <View style={styles.hostRow}>
          <View style={styles.hostAvatar}>
            <Text style={styles.hostAvatarText}>{hostInitials}</Text>
          </View>
          <View style={styles.hostInfo}>
            <Text style={styles.hostName}>{hostName}</Text>
            <Text style={styles.hostVehicle}>{hostVehicle}</Text>
          </View>
          <TouchableOpacity style={styles.callBtn}>
            <Text style={styles.callBtnIcon}>📞</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.msgBtn}>
            <Text style={styles.msgBtnIcon}>💬</Text>
          </TouchableOpacity>
        </View>

        {/* Drop zone */}
        <View style={styles.dropRow}>
          <Text style={styles.dropRowIcon}>📍</Text>
          <View>
            <Text style={styles.dropRowLabel}>Drop zone</Text>
            <Text style={styles.dropRowValue}>{dropZone}</Text>
          </View>
        </View>

        {/* Co-riders */}
        <View style={styles.coRidersRow}>
          <Text style={styles.coRidersLabel}>CO-RIDERS</Text>
          <View style={styles.coRidersAvatars}>
            {['AK', 'SR'].map((initials, i) => (
              <View key={i} style={[styles.coRiderAvatar, { marginLeft: i > 0 ? -8 : 0 }]}>
                <Text style={styles.coRiderText}>{initials}</Text>
              </View>
            ))}
            <Text style={styles.coRidersCount}>2 others</Text>
          </View>
        </View>

        {/* Action buttons */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.sosBtn}
            onPress={handleSOS}
            activeOpacity={0.85}
          >
            <Text style={styles.sosBtnIcon}>🚨</Text>
            <Text style={styles.sosBtnText}>SOS</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.endRideBtn}
            onPress={handleEndRide}
            activeOpacity={0.85}
          >
            <Text style={styles.endRideBtnText}>Arrived at Drop Zone</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  mapArea: {
    flex: 1,
    backgroundColor: '#e8f0e8',
    position: 'relative',
    overflow: 'hidden',
  },
  mapGrid: {
    position: 'absolute',
    inset: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  mapCell: {
    width: '20%',
    aspectRatio: 1,
    borderWidth: 0.5,
    borderColor: '#c8d5c8',
  },
  carDot: {
    position: 'absolute',
    top: '40%',
    left: '35%',
    backgroundColor: Colors.primaryContainer,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.background,
    ...Shadow.md,
  },
  carDotIcon: { fontSize: 20 },
  dropPin: {
    position: 'absolute',
    top: '25%',
    right: '20%',
    alignItems: 'center',
  },
  dropPinIcon: { fontSize: 28 },
  dropPinLabel: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    marginTop: -4,
  },
  dropPinText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.onPrimary,
  },
  rideCodeBadge: {
    position: 'absolute',
    top: Spacing.xl,
    left: Spacing.lg,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: Radius.md,
    padding: Spacing.md,
    ...Shadow.sm,
  },
  rideCodeLabel: {
    fontFamily: Typography.label,
    fontSize: 8,
    fontWeight: '700',
    color: Colors.outline,
    letterSpacing: 0.8,
  },
  rideCodeValue: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 16,
    color: Colors.primary,
  },
  panel: {
    backgroundColor: Colors.surfaceContainerLow,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    padding: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
    ...Shadow.top,
  },
  pullBar: {
    width: 40,
    height: 4,
    backgroundColor: Colors.outlineVariant,
    borderRadius: Radius.full,
    alignSelf: 'center',
    marginBottom: Spacing.sm,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  statusIcon: { fontSize: 18 },
  statusText: {
    fontFamily: Typography.label,
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  elapsedText: {
    fontFamily: Typography.label,
    fontSize: 11,
    color: Colors.outline,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  hostAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostAvatarText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.secondary,
  },
  hostInfo: { flex: 1 },
  hostName: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onSurface,
  },
  hostVehicle: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onSurfaceVariant,
  },
  callBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  callBtnIcon: { fontSize: 16 },
  msgBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  msgBtnIcon: { fontSize: 16 },
  dropRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'center',
    backgroundColor: '#fffbeb',
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 0.5,
    borderColor: '#fde68a',
  },
  dropRowIcon: { fontSize: 20 },
  dropRowLabel: {
    fontFamily: Typography.label,
    fontSize: 10,
    color: Colors.outline,
    letterSpacing: 0.5,
  },
  dropRowValue: {
    fontFamily: Typography.body,
    fontWeight: '700',
    fontSize: 13,
    color: Colors.onSurface,
  },
  coRidersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  coRidersLabel: {
    fontFamily: Typography.label,
    fontSize: 10,
    fontWeight: '700',
    color: Colors.outline,
    letterSpacing: 0.8,
  },
  coRidersAvatars: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  coRiderAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.background,
  },
  coRiderText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.secondary,
  },
  coRidersCount: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onSurfaceVariant,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  sosBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.errorContainer,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderWidth: 0.5,
    borderColor: Colors.error + '30',
  },
  sosBtnIcon: { fontSize: 18 },
  sosBtnText: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 14,
    color: Colors.error,
    letterSpacing: 1,
  },
  endRideBtn: {
    flex: 1,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    ...Shadow.sm,
  },
  endRideBtnText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onPrimary,
  },
});
