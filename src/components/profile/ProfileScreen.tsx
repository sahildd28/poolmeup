import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Colors, Spacing, Radius, Shadow, Typography } from '@constants/theme';
import { currentUser, rideHistory, pendingRequests } from '@constants/mockData';
import { UserRole } from '@/types/models';

interface ProfileScreenProps {
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onLogout: () => void;
  isLiveHost?: boolean;
  onGoOffline?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userRole,
  onRoleChange,
  onLogout,
  isLiveHost = false,
  onGoOffline,
}) => {
  const [activeRole, setActiveRole] = useState<'host' | 'consumer'>(
    userRole === 'host' ? 'host' : 'consumer'
  );

  const handleRoleSwitch = (role: 'host' | 'consumer') => {
    setActiveRole(role);
    onRoleChange(role);
  };

  const handleDeclineRequest = (id: string) => {
    Alert.alert('Declined', `Request from ${id} has been declined.`);
  };

  const handleAcceptRequest = (id: string, name: string) => {
    Alert.alert(
      'Accepted!',
      `${name} has been added to your pool. They will be notified immediately.`
    );
  };

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: onLogout },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarSmallText}>AS</Text>
          </View>
          <Text style={styles.screenTitle}>Profile</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.locationIcon}>📍</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Identity + Role Toggle */}
        <View style={styles.identityRow}>
          <View style={styles.identityInfo}>
            <Text style={styles.userName}>{currentUser.name}</Text>
            <Text style={styles.userRole}>
              {currentUser.company} • {currentUser.designation}
            </Text>
            <View style={styles.ratingRow}>
              <Text style={styles.starIcon}>⭐</Text>
              <Text style={styles.ratingValue}>{currentUser.rating.toFixed(1)}</Text>
              <Text style={styles.ratingCount}>
                ({currentUser.totalRides} rides)
              </Text>
            </View>
          </View>

          {/* Role Switcher */}
          <View style={styles.roleSwitcher}>
            {(['host', 'consumer'] as const).map((role) => (
              <TouchableOpacity
                key={role}
                style={[
                  styles.roleBtn,
                  activeRole === role && styles.roleBtnActive,
                ]}
                onPress={() => handleRoleSwitch(role)}
              >
                <Text
                  style={[
                    styles.roleBtnText,
                    activeRole === role && styles.roleBtnTextActive,
                  ]}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Live Host Banner */}
        {isLiveHost && (
          <View style={styles.liveBanner}>
            <View style={styles.liveDot} />
            <View style={styles.liveInfo}>
              <Text style={styles.liveTitle}>You're live as a host</Text>
              <Text style={styles.liveSub}>Riders can see your pool on the map</Text>
            </View>
            <TouchableOpacity
              style={styles.goOfflineBtn}
              onPress={onGoOffline}
            >
              <Text style={styles.goOfflineText}>Go Offline</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Active Requests (Host mode only) */}
        {activeRole === 'host' && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Active Requests</Text>
              <View style={styles.pendingBadge}>
                <Text style={styles.pendingText}>
                  {pendingRequests.length} PENDING
                </Text>
              </View>
            </View>

            {pendingRequests.map((req) => (
              <View key={req.id} style={styles.requestCard}>
                <View style={styles.requestLeft}>
                  <View style={styles.requestAvatar}>
                    <Text style={styles.requestAvatarText}>
                      {req.requesterInitials}
                    </Text>
                  </View>
                  <View>
                    <Text style={styles.requestName}>{req.requesterName}</Text>
                    <Text style={styles.requestEta}>
                      ETA: {req.etaMinutes} mins away
                    </Text>
                  </View>
                </View>
                <View style={styles.requestActions}>
                  <TouchableOpacity
                    style={styles.declineBtn}
                    onPress={() => handleDeclineRequest(req.id)}
                  >
                    <Text style={styles.declineBtnText}>✕</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.acceptBtn}
                    onPress={() =>
                      handleAcceptRequest(req.id, req.requesterName)
                    }
                  >
                    <Text style={styles.acceptBtnText}>✓</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Ride Rules */}
        <View style={styles.rulesCard}>
          <View style={styles.rulesHeader}>
            <Text style={styles.rulesIcon}>🛡</Text>
            <Text style={styles.rulesHeaderText}>RIDE RULES & SAFETY</Text>
          </View>
          <View style={styles.rulesGrid}>
            <View style={styles.ruleItem}>
              <View style={styles.ruleItemHeader}>
                <Text style={styles.ruleIcon}>🏍</Text>
                <Text style={styles.ruleItemTitle}>2-WHEELER</Text>
              </View>
              <Text style={styles.ruleItemText}>
                Gender-pairing only. Stay safe with verified peers.
              </Text>
            </View>
            <View style={styles.ruleItem}>
              <View style={styles.ruleItemHeader}>
                <Text style={styles.ruleIcon}>🚗</Text>
                <Text style={styles.ruleItemTitle}>4-WHEELER</Text>
              </View>
              <Text style={styles.ruleItemText}>
                Min 3 women and 2 men requirement for mix.
              </Text>
            </View>
          </View>
          <Text style={styles.rulesNote}>
            Safety first: Host destination remains private until confirmed.
          </Text>
        </View>

        {/* Ride History */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ride History</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>SEE ALL</Text>
            </TouchableOpacity>
          </View>

          {rideHistory.map((ride, i) => (
            <View
              key={ride.id}
              style={[
                styles.historyCard,
                i < rideHistory.length - 1 && styles.historyCardBorder,
              ]}
            >
              <View style={styles.historyLeft}>
                <View style={styles.dateBadge}>
                  <Text style={styles.dateMonth}>{ride.monthLabel}</Text>
                  <Text style={styles.dateDay}>{ride.dateLabel}</Text>
                </View>
                <View>
                  <Text style={styles.historyTitle}>{ride.title}</Text>
                  <View style={styles.historyPartnerRow}>
                    <Text style={styles.historyPartnerIcon}>👤</Text>
                    <Text style={styles.historyPartner}>{ride.partnerName}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.historyRight}>
                {ride.amount !== undefined && (
                  <Text style={styles.historyAmount}>₹{ride.amount}.00</Text>
                )}
                <Text style={styles.historyStatus}>
                  {ride.status.toUpperCase()}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <View style={styles.settingsList}>
            {[
              {
                icon: '🛡',
                title: 'Corporate Verification',
                subtitle: 'Verified with tcs.com',
                color: Colors.secondary,
              },
              {
                icon: '🚨',
                title: 'Emergency Contacts',
                subtitle: '2 contacts added',
                color: Colors.error,
              },
              {
                icon: '⚙️',
                title: 'App Settings',
                subtitle: 'Notifications, Theme, Language',
                color: Colors.onSurfaceVariant,
              },
              {
                icon: '🚗',
                title: 'Vehicle Details',
                subtitle: currentUser.vehicleModel || 'Not added',
                color: Colors.tertiary,
              },
            ].map((item, i) => (
              <TouchableOpacity
                key={item.title}
                style={[
                  styles.settingItem,
                  i < 3 && styles.settingItemBorder,
                ]}
              >
                <View style={styles.settingItemLeft}>
                  <Text style={styles.settingItemIcon}>{item.icon}</Text>
                  <View>
                    <Text style={styles.settingItemTitle}>{item.title}</Text>
                    <Text style={styles.settingItemSubtitle}>{item.subtitle}</Text>
                  </View>
                </View>
                <Text style={styles.settingChevron}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { label: 'Pools Done', value: currentUser.totalRides },
            { label: 'Rating', value: currentUser.rating.toFixed(1) },
            { label: 'Hosted', value: 18 },
          ].map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>LOG OUT</Text>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingHorizontal: Spacing.lg },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background,
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatarSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarSmallText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 13,
    color: Colors.secondary,
  },
  screenTitle: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 22,
    color: '#1A4175',
  },
  locationIcon: { fontSize: 22 },
  identityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: Spacing.lg,
    gap: Spacing.lg,
  },
  identityInfo: { flex: 1 },
  userName: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 26,
    color: Colors.onSurface,
    letterSpacing: -0.5,
  },
  userRole: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.secondary,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 3,
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  starIcon: { fontSize: 14, color: Colors.tertiaryFixedDim },
  ratingValue: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 15,
    color: Colors.onSurface,
  },
  ratingCount: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.outline,
  },
  roleSwitcher: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: Radius.md,
    padding: 4,
  },
  roleBtn: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 8,
    borderRadius: Radius.sm,
  },
  roleBtnActive: { backgroundColor: Colors.primary },
  roleBtnText: {
    fontFamily: Typography.label,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
  },
  roleBtnTextActive: { color: Colors.onPrimary },
  section: { marginBottom: Spacing.xxl },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 18,
    color: Colors.onSurface,
  },
  pendingBadge: {
    backgroundColor: Colors.errorContainer,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  pendingText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.onErrorContainer,
    letterSpacing: 0.5,
  },
  seeAll: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.secondary,
    letterSpacing: 0.8,
  },
  requestCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  requestLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  requestAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.surfaceContainerLow,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  requestAvatarText: {
    fontFamily: Typography.label,
    fontWeight: '700',
    fontSize: 13,
    color: Colors.secondary,
  },
  requestName: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onSurface,
  },
  requestEta: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.outline,
    marginTop: 2,
  },
  requestActions: { flexDirection: 'row', gap: Spacing.sm },
  declineBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.errorContainer + '50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineBtnText: { fontSize: 16, color: Colors.error },
  acceptBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.tertiaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptBtnText: { fontSize: 16, color: Colors.onPrimary },
  rulesCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.xxl,
    overflow: 'hidden',
  },
  rulesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  rulesIcon: { fontSize: 18 },
  rulesHeaderText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryFixed,
    letterSpacing: 1.2,
  },
  rulesGrid: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.lg },
  ruleItem: {
    flex: 1,
    backgroundColor: Colors.primaryContainer + '80',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.onPrimaryContainer + '30',
  },
  ruleItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 6,
  },
  ruleIcon: { fontSize: 14 },
  ruleItemTitle: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.5,
  },
  ruleItemText: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onPrimaryContainer,
    lineHeight: 16,
  },
  rulesNote: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onPrimaryContainer + 'cc',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  historyCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
    marginBottom: 2,
  },
  historyCardBorder: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.outlineVariant,
  },
  historyLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.lg },
  dateBadge: {
    width: 46,
    height: 46,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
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
  historyTitle: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onSurface,
  },
  historyPartnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 3,
  },
  historyPartnerIcon: { fontSize: 12 },
  historyPartner: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
  historyRight: { alignItems: 'flex-end' },
  historyAmount: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.tertiaryFixedDim,
  },
  historyStatus: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.outline,
    letterSpacing: 0.5,
    marginTop: 2,
  },
  settingsList: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.xl,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.surfaceContainerLow,
  },
  settingItemBorder: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.outlineVariant,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  settingItemIcon: { fontSize: 20 },
  settingItemTitle: {
    fontFamily: Typography.body,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onSurface,
  },
  settingItemSubtitle: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.outline,
    marginTop: 2,
  },
  settingChevron: {
    fontSize: 20,
    color: Colors.outline,
    fontWeight: '300',
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 22,
    color: Colors.onSurface,
  },
  statLabel: {
    fontFamily: Typography.label,
    fontSize: 10,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
    letterSpacing: 0.3,
  },
  logoutBtn: {
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  logoutText: {
    fontFamily: Typography.label,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.error,
    letterSpacing: 1.2,
  },
  liveBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: '#f0fdf4',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.tertiaryFixedDim + '60',
  },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.tertiaryFixedDim,
    flexShrink: 0,
  },
  liveInfo: { flex: 1 },
  liveTitle: {
    fontFamily: Typography.label,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.tertiary,
  },
  liveSub: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  goOfflineBtn: {
    backgroundColor: Colors.errorContainer,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  goOfflineText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.error,
  },
});
