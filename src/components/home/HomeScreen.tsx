import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Platform,
  Alert,
  Animated,
  Dimensions,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius, Shadow } from '@constants/theme';
import { HostCard } from './HostCard';
import { Host, UserRole } from '@/types/models';
import { activeHosts } from '@constants/mockData';

// Lazy import ZoneMap so a missing API key doesn't crash the whole screen
let ZoneMap: React.ComponentType<any> | null = null;
try {
  ZoneMap = require('./ZoneMap').ZoneMap;
} catch {
  ZoneMap = null;
}

// Fallback map when react-native-maps isn't configured yet
const MapFallback: React.FC<{ hostCount: number }> = ({ hostCount }) => (
  <View style={fb.map}>
    <View style={fb.road_h1} /><View style={fb.road_h2} /><View style={fb.road_h3} />
    <View style={fb.road_v1} /><View style={fb.road_v2} /><View style={fb.road_v3} />
    <View style={fb.itPark}><Text style={fb.itLabel}>NESCO IT PARK</Text></View>
    <View style={fb.zone}><Text style={fb.zoneLabel}>TCS OLYMPUS ZONE</Text></View>
    <View style={[fb.pin, fb.pinCar, { top: '28%', left: '52%' }]}><Text style={fb.pinIcon}>🚗</Text></View>
    <View style={[fb.pin, fb.pinBike, { top: '46%', left: '30%' }]}><Text style={fb.pinIcon}>🏍</Text></View>
    <View style={[fb.pin, fb.pinCar, { top: '22%', left: '70%' }]}><Text style={fb.pinIcon}>🚗</Text></View>
    <View style={fb.userWrap}><View style={fb.userRing} /><View style={fb.userDot} /></View>
    <View style={fb.apiNotice}>
      <Text style={fb.apiNoticeText}>Add Google Maps API key in app.json to enable live map</Text>
    </View>
  </View>
);

const fb = StyleSheet.create({
  map: { flex: 1, backgroundColor: '#e8f0e8', position: 'relative', overflow: 'hidden' },
  road_h1: { position: 'absolute', left: 0, right: 0, top: '30%', height: 7, backgroundColor: '#c8d5c8' },
  road_h2: { position: 'absolute', left: 0, right: 0, top: '55%', height: 7, backgroundColor: '#c8d5c8' },
  road_h3: { position: 'absolute', left: 0, right: 0, top: '75%', height: 5, backgroundColor: '#d0dbd0' },
  road_v1: { position: 'absolute', top: 0, bottom: 0, left: '25%', width: 6, backgroundColor: '#c8d5c8' },
  road_v2: { position: 'absolute', top: 0, bottom: 0, left: '55%', width: 6, backgroundColor: '#c8d5c8' },
  road_v3: { position: 'absolute', top: 0, bottom: 0, left: '78%', width: 5, backgroundColor: '#d0dbd0' },
  itPark: { position: 'absolute', top: '10%', left: '28%', width: '35%', height: '18%', backgroundColor: '#b8c8b8', borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  itLabel: { fontFamily: 'System', fontSize: 8, fontWeight: '700', color: '#3a4a3a', letterSpacing: 0.5 },
  zone: { position: 'absolute', top: '38%', left: '18%', width: '58%', height: '30%', backgroundColor: Colors.primaryContainer + '25', borderWidth: 2, borderColor: Colors.primaryContainer + '45', borderRadius: 80, alignItems: 'center', justifyContent: 'center' },
  zoneLabel: { fontFamily: 'System', fontSize: 9, fontWeight: '800', color: Colors.primaryContainer, letterSpacing: 1.5, textAlign: 'center' },
  pin: { position: 'absolute', width: 38, height: 38, borderRadius: 19, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.18, shadowRadius: 4 },
  pinCar: { backgroundColor: Colors.primaryContainer },
  pinBike: { backgroundColor: Colors.secondary },
  pinIcon: { fontSize: 18 },
  userWrap: { position: 'absolute', top: '46%', left: '43%', width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  userRing: { position: 'absolute', width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.secondary + '30' },
  userDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: Colors.secondary, borderWidth: 2.5, borderColor: '#fff' },
  apiNotice: { position: 'absolute', bottom: 130, left: Spacing.md, right: Spacing.md, backgroundColor: 'rgba(255,255,255,0.88)', borderRadius: Radius.md, padding: Spacing.sm, alignItems: 'center' },
  apiNoticeText: { fontFamily: 'System', fontSize: 10, color: Colors.onSurfaceVariant, textAlign: 'center' },
});

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Bottom sheet snap points (distance from bottom of screen)
const SHEET_PEEK   = 130;
const SHEET_HALF   = SCREEN_HEIGHT * 0.45;
const SHEET_FULL   = SCREEN_HEIGHT * 0.80; // leaves ~20% for map to show at top

type FilterKey = 'all' | 'car' | 'bike' | 'women';

interface HomeScreenProps {
  userRole: UserRole;
  onRoleSwitch: (role: 'host' | 'consumer') => void;
  onRequestRide?: (host: Host) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  userRole, onRoleSwitch, onRequestRide,
}) => {
  const insets = useSafeAreaInsets();
  const [filter, setFilter]             = useState<FilterKey>('all');
  const [search, setSearch]           = useState('');
  const [selectedHost, setSelectedHost] = useState<Host | null>(null);
  const [showRouteFor, setShowRouteFor] = useState<string | null>(null);

  // Bottom sheet animation
  const sheetY = useRef(new Animated.Value(SHEET_PEEK)).current;
  const lastY   = useRef(SHEET_PEEK);

  const snapTo = useCallback((target: number) => {
    lastY.current = target;
    Animated.spring(sheetY, {
      toValue: target,
      useNativeDriver: false,
      tension: 65,
      friction: 11,
    }).start();
  }, [sheetY]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 5,
      onPanResponderMove: (_, g) => {
        const next = lastY.current - g.dy;
        const clamped = Math.max(SHEET_PEEK, Math.min(SHEET_FULL, next));
        sheetY.setValue(clamped);
      },
      onPanResponderRelease: (_, g) => {
        const current = lastY.current - g.dy;
        const velocity = -g.vy; // positive = upward

        // Snap to nearest point based on velocity + position
        let target: number;
        if (velocity > 0.5) {
          target = current > SHEET_HALF ? SHEET_FULL : SHEET_HALF;
        } else if (velocity < -0.5) {
          target = current < SHEET_HALF ? SHEET_PEEK : SHEET_HALF;
        } else {
          const distPeek = Math.abs(current - SHEET_PEEK);
          const distHalf = Math.abs(current - SHEET_HALF);
          const distFull = Math.abs(current - SHEET_FULL);
          const min = Math.min(distPeek, distHalf, distFull);
          target = min === distPeek ? SHEET_PEEK : min === distHalf ? SHEET_HALF : SHEET_FULL;
        }

        lastY.current = target;
        Animated.spring(sheetY, {
          toValue: target,
          useNativeDriver: false,
          tension: 65,
          friction: 11,
        }).start();
      },
    }),
  ).current;

  const filtered = activeHosts.filter((h) => {
    const matchesFilter =
      filter === 'car' ? h.vehicleType !== 'bike'
      : filter === 'bike' ? h.vehicleType === 'bike'
      : filter === 'women' ? h.isWomenOnly
      : true;
    const matchesSearch =
      search === '' ||
      h.user.name.toLowerCase().includes(search.toLowerCase()) ||
      h.dropZone.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleHostMarkerPress = useCallback((host: Host) => {
    setSelectedHost(host);
    setShowRouteFor(host.id);
    snapTo(SHEET_HALF);
  }, [snapTo]);

  const handleMapPress = useCallback(() => {
    setSelectedHost(null);
    setShowRouteFor(null);
    snapTo(SHEET_PEEK);
  }, [snapTo]);

  const handleCardPress = useCallback((host: Host) => {
    setSelectedHost(host);
    setShowRouteFor(host.id);
    // don't collapse — they're reading the card
  }, []);

  const handleHostRide = () => {
    Alert.alert(
      'Go Live as Host',
      'Your home address stays private.\nRiders only see your route corridor.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Go Live', onPress: () => onRoleSwitch('host') },
      ],
    );
  };

  return (
    <View style={s.root}>
      {/* ── Full-screen map underneath everything ── */}
      {ZoneMap ? (
        <ZoneMap
          hosts={filtered}
          selectedHostId={selectedHost?.id ?? null}
          showRouteForHostId={showRouteFor}
          zoneRadiusM={500}
          onHostMarkerPress={handleHostMarkerPress}
          onMapPress={handleMapPress}
          onRecenterPress={() => {}}
          onZoomIn={() => {}}
          onZoomOut={() => {}}
        />
      ) : (
        <MapFallback hostCount={filtered.length} />
      )}

      {/* ── Floating overlay: search + zone row below it ── */}
      <View style={s.safeOverlay} pointerEvents="box-none">

        {/* Search bar — only thing at the very top, padded below status bar */}
        <View style={[s.searchBar, { marginTop: insets.top + Spacing.sm }]}>
          <Text style={{ fontSize: 16 }}>🔍</Text>
          <TextInput
            style={s.searchInput}
            placeholder="Search drop location or name…"
            placeholderTextColor={Colors.outline}
            value={search}
            onChangeText={(t) => { setSearch(t); snapTo(SHEET_HALF); }}
            onFocus={() => snapTo(SHEET_HALF)}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={{ fontSize: 16, color: Colors.outline }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Zone pill + Ride/Host toggle — sit below the search bar */}
        <View style={s.subBar} pointerEvents="box-none">
          {/* Zone pill */}
          <View style={s.zonePill} pointerEvents="none">
            <View style={s.zoneDot} />
            <View>
              <Text style={s.zoneLabelSm}>Current Zone</Text>
              <Text style={s.zoneName}>Powai IT Park</Text>
            </View>
          </View>

          {/* Ride / Host toggle */}
          <View style={s.modeToggle}>
            {(['consumer', 'host'] as const).map((r) => (
              <TouchableOpacity
                key={r}
                style={[s.modeBtn, userRole === r && s.modeBtnActive]}
                onPress={() => r === 'host' ? handleHostRide() : onRoleSwitch(r)}
              >
                <Text style={[s.modeBtnText, userRole === r && s.modeBtnTextActive]}>
                  {r === 'host' ? '🚗 Host' : '🪑 Ride'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </View>

      {/* ── Animated bottom sheet ── */}
      <Animated.View
        style={[s.sheet, { height: sheetY, zIndex: 10 }]}
        {...panResponder.panHandlers}
      >
        {/* Pull handle */}
        <View style={s.pullHandle} />

        {/* Header — always visible */}
        <View style={s.sheetHeader}>
          <View>
            <Text style={s.sheetTitle}>
              {selectedHost ? selectedHost.user.name : 'Active Pools'}
            </Text>
            <Text style={s.sheetSub}>
              {selectedHost
                ? `${selectedHost.vehicleModel} · Leaves ${selectedHost.departureTime}`
                : `${filtered.length} hosts in Powai IT Park`}
            </Text>
          </View>
          {selectedHost && (
            <TouchableOpacity
              style={s.clearBtn}
              onPress={() => { setSelectedHost(null); setShowRouteFor(null); snapTo(SHEET_PEEK); }}
            >
              <Text style={s.clearBtnText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Filter chips row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={s.chipScroll}
          contentContainerStyle={{ paddingHorizontal: Spacing.lg }}
        >
          {([
            { key: 'all',   label: 'All' },
            { key: 'car',   label: '🚗 Cars' },
            { key: 'bike',  label: '🏍 Bikes' },
            { key: 'women', label: '👩 Women-safe' },
          ] as { key: FilterKey; label: string }[]).map((f) => (
            <TouchableOpacity
              key={f.key}
              style={[s.chip, filter === f.key && s.chipActive]}
              onPress={() => { setFilter(f.key); snapTo(SHEET_HALF); }}
            >
              <Text style={[s.chipText, filter === f.key && s.chipTextActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Scrollable card list */}
        <ScrollView
          style={s.cardList}
          contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
          onScrollBeginDrag={() => snapTo(SHEET_FULL)}
          scrollEventThrottle={16}
          nestedScrollEnabled
        >
          {/* If a host is selected, show its card full first */}
          {selectedHost && (
            <View style={s.selectedBanner}>
              <Text style={s.selectedBannerText}>📍 Route shown on map</Text>
            </View>
          )}

          {filtered.length === 0 ? (
            <View style={s.empty}>
              <Text style={{ fontSize: 36 }}>🔍</Text>
              <Text style={s.emptyTitle}>No pools found</Text>
              <Text style={s.emptySub}>Zone radius is expanding to nearby parks…</Text>
            </View>
          ) : (
            filtered.map((host) => (
              <TouchableOpacity
                key={host.id}
                activeOpacity={1}
                onPress={() => handleCardPress(host)}
              >
                <HostCard
                  host={host}
                  onRequest={onRequestRide}
                  compact={selectedHost !== null && selectedHost.id !== host.id}
                />
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </Animated.View>
    </View>
  );
};

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#e8f0e8',
    position: 'relative',
  },

  // Overlay — sits above the map but BELOW the bottom sheet
  safeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 5,  // map = 0, overlay = 5, sheet = 10
  },

  // Search bar — topmost element, marginTop applied inline with insets.top
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.lg,
    // marginTop set inline: insets.top + Spacing.sm
    paddingHorizontal: Spacing.lg,
    paddingVertical: Platform.OS === 'ios' ? 13 : 10,
    gap: Spacing.md,
    ...Shadow.md,
  },

  // Zone pill + mode toggle row — sits directly below search bar
  subBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.sm,
  },
  zonePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    ...Shadow.sm,
  },
  zoneDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.tertiaryFixedDim,
  },
  zoneLabelSm: {
    fontFamily: Typography.body,
    fontSize: 9,
    color: Colors.onSurfaceVariant,
  },
  zoneName: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 13,
    color: Colors.zoneBlue,
    letterSpacing: -0.2,
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: Radius.full,
    padding: 3,
    gap: 2,
    ...Shadow.sm,
  },
  modeBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  modeBtnActive: { backgroundColor: Colors.primaryContainer },
  modeBtnText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
  modeBtnTextActive: { color: Colors.onPrimary },

  searchInput: {
    flex: 1,
    fontFamily: Typography.body,
    fontSize: 14,
    color: Colors.onSurface,
  },

  // Bottom sheet
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surfaceContainerLow,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    ...Shadow.top,
    overflow: 'hidden',
  },
  pullHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.outlineVariant,
    borderRadius: Radius.full,
    alignSelf: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  sheetTitle: {
    fontFamily: Typography.headline,
    fontWeight: '800',
    fontSize: 20,
    color: Colors.onSurface,
  },
  sheetSub: {
    fontFamily: Typography.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  clearBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtnText: { fontSize: 14, color: Colors.onSurfaceVariant },

  chipScroll: { marginBottom: Spacing.md, maxHeight: 46 },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 7,
    borderRadius: Radius.full,
    borderWidth: 0.5,
    borderColor: Colors.outlineVariant,
    backgroundColor: Colors.surfaceContainerLowest,
    marginRight: Spacing.sm,
    alignSelf: 'flex-start',   // ← prevents vertical stretch
    height: 34,                 // ← fixed height
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: Colors.primaryContainer, borderColor: Colors.primaryContainer },
  chipText: { fontFamily: Typography.label, fontSize: 12, fontWeight: '600', color: Colors.onSurfaceVariant },
  chipTextActive: { color: Colors.onPrimary },

  cardList: { flex: 1 },

  selectedBanner: {
    backgroundColor: Colors.primaryContainer + '20',
    borderRadius: Radius.md,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: Colors.primaryContainer + '40',
  },
  selectedBannerText: {
    fontFamily: Typography.label,
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primaryContainer,
  },

  empty: { alignItems: 'center', paddingVertical: Spacing.xxxl, gap: Spacing.md },
  emptyTitle: { fontFamily: Typography.headline, fontWeight: '700', fontSize: 17, color: Colors.onSurface },
  emptySub: { fontFamily: Typography.body, fontSize: 13, color: Colors.onSurfaceVariant, textAlign: 'center' },
});
