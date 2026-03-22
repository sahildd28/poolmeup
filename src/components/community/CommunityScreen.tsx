import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import { Colors, Spacing, Radius, Shadow, Typography } from '@constants/theme';
import { communities, recentPoolers } from '@constants/mockData';
import { Community } from '@/types/models';

const RecentPoolerBubble: React.FC<{
  initials: string;
  name: string;
  isOnline?: boolean;
}> = ({ initials, name, isOnline = true }) => (
  <View style={styles.bubbleWrap}>
    <View style={styles.bubble}>
      <Text style={styles.bubbleText}>{initials}</Text>
      {isOnline && <View style={styles.onlineDot} />}
    </View>
    <Text style={styles.bubbleName} numberOfLines={1}>
      {name.split(' ')[0]}
    </Text>
    <Text style={styles.bubbleStatus}>Ready</Text>
  </View>
);

const CommunityCard: React.FC<{
  community: Community;
  onPress: (c: Community) => void;
  onJoin: (c: Community) => void;
}> = ({ community, onPress, onJoin }) => (
  <TouchableOpacity
    style={styles.communityCard}
    onPress={() => onPress(community)}
    activeOpacity={0.85}
  >
    {/* Logo + Name */}
    <View style={styles.communityHeader}>
      <View style={[styles.companyLogo, { backgroundColor: community.logoBg }]}>
        <Text style={[styles.companyLogoText, { color: community.logoColor }]}>
          {community.logoInitial}
        </Text>
      </View>
      <View style={styles.communityNameBlock}>
        <Text style={styles.communityName}>{community.name}</Text>
        <View style={styles.buildingRow}>
          <Text style={styles.buildingIcon}>🏢</Text>
          <Text style={styles.buildingText}>{community.building}</Text>
        </View>
      </View>
      {community.isVerified && (
        <View style={styles.verifiedBadge}>
          <Text style={styles.verifiedText}>VERIFIED</Text>
        </View>
      )}
    </View>

    {/* Stats */}
    <View style={styles.statsRow}>
      <View style={styles.statBox}>
        <Text style={styles.statLabel}>ACTIVE POOLS</Text>
        <Text style={styles.statValue}>{community.activePools}</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.statLabel}>LOOKING</Text>
        <Text style={styles.statValue}>{community.lookingForPool}</Text>
      </View>
    </View>

    {/* CTA */}
    {community.isJoined ? (
      <TouchableOpacity
        style={styles.viewCommunityBtn}
        onPress={() => onPress(community)}
      >
        <Text style={styles.viewCommunityText}>View Community</Text>
      </TouchableOpacity>
    ) : (
      <TouchableOpacity
        style={styles.joinBtn}
        onPress={() => onJoin(community)}
      >
        <Text style={styles.joinBtnText}>Join Community</Text>
      </TouchableOpacity>
    )}
  </TouchableOpacity>
);

interface CommunityScreenProps {}

export const CommunityScreen: React.FC<CommunityScreenProps> = () => {
  const [searchText, setSearchText] = useState('');

  const filteredCommunities = communities.filter(
    (c) =>
      searchText === '' ||
      c.name.toLowerCase().includes(searchText.toLowerCase()) ||
      c.company.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleView = (community: Community) => {
    Alert.alert(
      community.name,
      `${community.totalMembers} members\n${community.activePools} active pools right now\n\nView all hosted rides and member activity here.`
    );
  };

  const handleJoin = (community: Community) => {
    Alert.alert(
      'Join Community',
      `You're requesting to join ${community.name}.\n\nAdmin verification required for company communities.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Request Access', style: 'default' },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarSmallText}>AS</Text>
          </View>
          <Text style={styles.screenTitle}>ZonePool</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.locationIcon}>📍</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search companies or zones..."
            placeholderTextColor={Colors.outline}
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity>
            <Text style={styles.adjustIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Poolers */}
        <Text style={styles.sectionLabel}>RECENT POOLERS</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bubblesScroll}
        >
          {recentPoolers.map((pooler, i) => (
            <RecentPoolerBubble
              key={pooler.id}
              initials={pooler.initials!}
              name={pooler.name!}
              isOnline={i < 3}
            />
          ))}
        </ScrollView>

        {/* Communities */}
        <Text style={styles.sectionTitle}>Your Communities</Text>

        {filteredCommunities.map((community) => (
          <CommunityCard
            key={community.id}
            community={community}
            onPress={handleView}
            onJoin={handleJoin}
          />
        ))}

        {/* Global Zone Banner */}
        <View style={styles.globalZoneBanner}>
          <View style={styles.globalZoneHeader}>
            <Text style={styles.globalZoneIcon}>🌐</Text>
            <Text style={styles.globalZoneLabel}>GLOBAL ZONE COMMUNITY</Text>
          </View>
          <Text style={styles.globalZoneTitle}>Wider Radius Search</Text>
          <Text style={styles.globalZoneText}>
            Can't find a direct company match? Connect with professionals from
            nearby corporate parks in your zone.
          </Text>

          {/* Avatar stack */}
          <View style={styles.avatarStack}>
            {['AK', 'RM', 'PS'].map((initials, i) => (
              <View
                key={initials}
                style={[styles.stackAvatar, { marginLeft: i > 0 ? -10 : 0, zIndex: 3 - i }]}
              >
                <Text style={styles.stackAvatarText}>{initials}</Text>
              </View>
            ))}
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>+2k</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.exploreBtn}>
            <Text style={styles.exploreBtnText}>Explore Global Zone →</Text>
          </TouchableOpacity>
        </View>

        {/* Safety Banner */}
        <View style={styles.safetyBanner}>
          <View style={styles.safetyHeader}>
            <Text style={styles.safetyIcon}>🛡</Text>
            <Text style={styles.safetyHeaderText}>ZONE SAFETY RULES</Text>
          </View>
          <View style={styles.safetyGrid}>
            <View style={styles.safetyCard}>
              <Text style={styles.safetyCardIcon}>🏍</Text>
              <Text style={styles.safetyCardTitle}>2-WHEELER</Text>
              <Text style={styles.safetyCardText}>
                Gender-pairing only. Stay safe with verified peers.
              </Text>
            </View>
            <View style={styles.safetyCard}>
              <Text style={styles.safetyCardIcon}>🚗</Text>
              <Text style={styles.safetyCardTitle}>4-WHEELER</Text>
              <Text style={styles.safetyCardText}>
                Min 3 women & 2 men requirement for mixed pools.
              </Text>
            </View>
          </View>
          <Text style={styles.safetyNote}>
            Safety first: Host destination remains private until confirmed.
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xxl },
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
    fontWeight: '800',
    fontSize: 20,
    color: '#1A4175',
  },
  locationIcon: { fontSize: 22 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  searchIcon: { fontSize: 18 },
  searchInput: {
    flex: 1,
    fontFamily: Typography.body,
    fontSize: 14,
    color: Colors.onSurface,
  },
  adjustIcon: { fontSize: 18 },
  sectionLabel: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    letterSpacing: 1.2,
    marginBottom: Spacing.md,
  },
  bubblesScroll: { marginBottom: Spacing.xxl },
  bubbleWrap: {
    alignItems: 'center',
    marginRight: Spacing.lg,
    width: 60,
  },
  bubble: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.tertiaryFixedDim,
    marginBottom: 6,
    position: 'relative',
  },
  bubbleText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 16,
    color: Colors.secondary,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.tertiaryFixedDim,
    borderWidth: 2,
    borderColor: Colors.background,
  },
  bubbleName: {
    fontFamily: Typography.body,
    fontSize: 11,
    fontWeight: '500',
    color: Colors.onSurface,
  },
  bubbleStatus: {
    fontFamily: Typography.label,
    fontSize: 9,
    color: Colors.tertiary,
    fontWeight: '600',
  },
  sectionTitle: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 22,
    color: Colors.onSurface,
    marginBottom: Spacing.lg,
  },
  communityCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    ...Shadow.sm,
  },
  communityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  companyLogo: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyLogoText: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 18,
  },
  communityNameBlock: { flex: 1 },
  communityName: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 16,
    color: Colors.onSurface,
  },
  buildingRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  buildingIcon: { fontSize: 11 },
  buildingText: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onSurfaceVariant,
  },
  verifiedBadge: {
    backgroundColor: Colors.surfaceContainerLow,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 0.5,
    borderColor: Colors.tertiaryFixedDim,
  },
  verifiedText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.tertiaryContainer,
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  statLabel: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  statValue: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 22,
    color: Colors.onSurface,
  },
  viewCommunityBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
  },
  viewCommunityText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onPrimary,
  },
  joinBtn: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
  },
  joinBtnText: {
    fontFamily: Typography.headline,
    fontWeight: '700',
    fontSize: 14,
    color: Colors.onSurface,
  },
  globalZoneBanner: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    borderWidth: 0.5,
    borderColor: Colors.secondary + '30',
  },
  globalZoneHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  globalZoneIcon: { fontSize: 18, color: Colors.secondary },
  globalZoneLabel: {
    fontFamily: Typography.label,
    fontSize: 10,
    fontWeight: '700',
    color: Colors.secondary,
    letterSpacing: 1,
  },
  globalZoneTitle: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 20,
    color: Colors.onSurface,
    marginBottom: Spacing.sm,
  },
  globalZoneText: {
    fontFamily: Typography.body,
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  stackAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  stackAvatarText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.secondary,
  },
  countBadge: {
    marginLeft: 6,
    backgroundColor: Colors.surfaceContainerHigh,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  countBadgeText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.secondary,
  },
  exploreBtn: {},
  exploreBtnText: {
    fontFamily: Typography.body,
    fontSize: 14,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  safetyBanner: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  safetyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  safetyIcon: { fontSize: 18 },
  safetyHeaderText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryFixed,
    letterSpacing: 1,
  },
  safetyGrid: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.lg },
  safetyCard: {
    flex: 1,
    backgroundColor: Colors.primaryContainer + '80',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.onPrimaryContainer + '30',
  },
  safetyCardIcon: { fontSize: 18, marginBottom: 4 },
  safetyCardTitle: {
    fontFamily: Typography.label,
    fontSize: 10,
    fontWeight: '700',
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  safetyCardText: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onPrimaryContainer,
    lineHeight: 16,
  },
  safetyNote: {
    fontFamily: Typography.body,
    fontSize: 11,
    color: Colors.onPrimaryContainer + 'cc',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
