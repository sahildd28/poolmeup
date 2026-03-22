import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import MapView, {
  Marker,
  Circle,
  Polyline,
  Callout,
  PROVIDER_GOOGLE,
  Region,
} from 'react-native-maps';
import { Colors, Typography, Spacing, Radius, Shadow } from '@constants/theme';
import { Host } from '@/types/models';

// ─── Powai IT Park center coordinate ────────────────────────────────────────
const POWAI_CENTER = {
  latitude: 19.1176,
  longitude: 72.9060,
};

const INITIAL_REGION: Region = {
  ...POWAI_CENTER,
  latitudeDelta: 0.025,
  longitudeDelta: 0.025,
};

// ─── Mock coordinates for hosts (replace with real GPS from backend) ─────────
const HOST_COORDINATES: Record<string, { latitude: number; longitude: number }> = {
  h1: { latitude: 19.1195, longitude: 72.9080 },
  h2: { latitude: 19.1155, longitude: 72.9045 },
  h3: { latitude: 19.1210, longitude: 72.9100 },
};

// Mock route corridor polylines (replace with Google Directions API)
const HOST_ROUTES: Record<string, { latitude: number; longitude: number }[]> = {
  h1: [
    { latitude: 19.1195, longitude: 72.9080 },
    { latitude: 19.1180, longitude: 72.9150 },
    { latitude: 19.1100, longitude: 72.9250 },
    { latitude: 19.0950, longitude: 72.9400 }, // near WEH
  ],
  h2: [
    { latitude: 19.1155, longitude: 72.9045 },
    { latitude: 19.1120, longitude: 72.9000 },
    { latitude: 19.1050, longitude: 72.8900 },
  ],
  h3: [
    { latitude: 19.1210, longitude: 72.9100 },
    { latitude: 19.1300, longitude: 72.9200 },
    { latitude: 19.1450, longitude: 72.9350 },
  ],
};

// User's current location (replace with expo-location)
const USER_LOCATION = { latitude: 19.1170, longitude: 72.9065 };

// ─── Map style — muted/clean for IT park look ────────────────────────────────
const MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#f0f4f0' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#4a5568' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road.arterial', elementType: 'geometry', stylers: [{ color: '#e8edf0' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#dde6ec' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#b8d4e8' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#d4e8d4' }] },
  { featureType: 'poi.business', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
];

// ─── Custom marker callout ────────────────────────────────────────────────────
const HostCallout: React.FC<{ host: Host }> = ({ host }) => (
  <View style={cs.callout}>
    <View style={cs.calloutHeader}>
      <View style={cs.calloutAvatar}>
        <Text style={cs.calloutAvatarText}>{host.user.initials}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={cs.calloutName}>{host.user.name}</Text>
        <Text style={cs.calloutSub}>{host.user.company} · ★ {host.rating}</Text>
      </View>
      {host.isWomenOnly && (
        <View style={cs.womenBadge}><Text style={cs.womenBadgeText}>W</Text></View>
      )}
    </View>
    <View style={cs.calloutRow}>
      <Text style={cs.calloutIcon}>{host.vehicleType === 'bike' ? '🏍' : '🚗'}</Text>
      <Text style={cs.calloutDetail}>{host.vehicleModel} · {host.availableSeats} seats left</Text>
    </View>
    <View style={cs.calloutRow}>
      <Text style={cs.calloutIcon}>🕐</Text>
      <Text style={cs.calloutDetail}>Leaves {host.departureTime}</Text>
    </View>
    <View style={cs.calloutRow}>
      <Text style={cs.calloutIcon}>📍</Text>
      <Text style={cs.calloutDetail} numberOfLines={1}>{host.dropZone}</Text>
    </View>
    <View style={cs.calloutCta}>
      <Text style={cs.calloutCtaText}>Tap to Request Seat</Text>
    </View>
  </View>
);

const cs = StyleSheet.create({
  callout: { width: 220, backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg, padding: Spacing.md, ...Shadow.md },
  calloutHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  calloutAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surfaceContainerHigh, alignItems: 'center', justifyContent: 'center' },
  calloutAvatarText: { fontFamily: Typography.headline, fontWeight: '700', fontSize: 12, color: Colors.secondary },
  calloutName: { fontFamily: Typography.headline, fontWeight: '700', fontSize: 13, color: Colors.onSurface },
  calloutSub: { fontFamily: Typography.body, fontSize: 11, color: Colors.onSurfaceVariant },
  womenBadge: { backgroundColor: '#fce7f3', width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  womenBadgeText: { fontFamily: Typography.label, fontSize: 10, fontWeight: '700', color: Colors.womenAccentDark },
  calloutRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 3 },
  calloutIcon: { fontSize: 12, width: 16 },
  calloutDetail: { fontFamily: Typography.body, fontSize: 11, color: Colors.onSurfaceVariant, flex: 1 },
  calloutCta: { marginTop: Spacing.sm, backgroundColor: Colors.primaryContainer, borderRadius: Radius.sm, paddingVertical: 6, alignItems: 'center' },
  calloutCtaText: { fontFamily: Typography.label, fontSize: 11, fontWeight: '700', color: Colors.onPrimary },
});

// ─── Main ZoneMap component ───────────────────────────────────────────────────

interface ZoneMapProps {
  hosts: Host[];
  selectedHostId: string | null;
  showRouteForHostId: string | null;
  zoneRadiusM: number;
  onHostMarkerPress: (host: Host) => void;
  onMapPress: () => void;
  onRecenterPress: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

export const ZoneMap: React.FC<ZoneMapProps> = ({
  hosts,
  selectedHostId,
  showRouteForHostId,
  zoneRadiusM,
  onHostMarkerPress,
  onMapPress,
  onRecenterPress,
}) => {
  const mapRef = useRef<MapView>(null);
  const [mapType, setMapType] = useState<'standard' | 'satellite'>('standard');
  const [showAllRoutes, setShowAllRoutes] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Pulse animation for user location dot
  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.6, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ]),
    ).start();
  }, [pulseAnim]);

  const recenter = useCallback(() => {
    mapRef.current?.animateToRegion(INITIAL_REGION, 600);
    onRecenterPress();
  }, [onRecenterPress]);

  const zoomIn = useCallback(() => {
    mapRef.current?.getCamera().then((cam) => {
      if (!cam) return;
      mapRef.current?.animateCamera(
        { zoom: (cam.zoom ?? 14) + 1 },
        { duration: 300 },
      );
    });
  }, []);

  const zoomOut = useCallback(() => {
    mapRef.current?.getCamera().then((cam) => {
      if (!cam) return;
      mapRef.current?.animateCamera(
        { zoom: (cam.zoom ?? 14) - 1 },
        { duration: 300 },
      );
    });
  }, []);

  const focusHost = useCallback((host: Host) => {
    const coord = HOST_COORDINATES[host.id];
    if (!coord) return;
    mapRef.current?.animateToRegion(
      { ...coord, latitudeDelta: 0.012, longitudeDelta: 0.012 },
      500,
    );
  }, []);

  const getRouteColor = (hostId: string) => {
    const host = hosts.find((h) => h.id === hostId);
    if (!host) return Colors.primaryContainer;
    if (host.isWomenOnly) return Colors.womenAccent;
    if (host.vehicleType === 'bike') return Colors.secondary;
    return Colors.primaryContainer;
  };

  return (
    <View style={ms.container}>
      <MapView
        ref={mapRef}
        style={ms.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={INITIAL_REGION}
        customMapStyle={mapType === 'standard' ? MAP_STYLE : []}
        mapType={mapType}
        showsUserLocation={false} // We draw our own for custom look
        showsMyLocationButton={false}
        showsCompass={false}
        showsScale={false}
        onPress={onMapPress}
        rotateEnabled
        pitchEnabled
        zoomEnabled
        scrollEnabled
        moveOnMarkerPress={false}
      >
        {/* ── Zone radius circle ── */}
        <Circle
          center={POWAI_CENTER}
          radius={zoneRadiusM}
          strokeColor={Colors.primaryContainer + '80'}
          fillColor={Colors.primaryContainer + '12'}
          strokeWidth={1.5}
        />

        {/* ── Secondary zone boundary (expanded radius) ── */}
        <Circle
          center={POWAI_CENTER}
          radius={zoneRadiusM * 2.5}
          strokeColor={Colors.secondary + '30'}
          fillColor={Colors.secondary + '05'}
          strokeWidth={1}
          lineDashPattern={[8, 6]}
        />

        {/* ── Route corridors ── */}
        {hosts.map((host) => {
          const route = HOST_ROUTES[host.id];
          const show = showAllRoutes || showRouteForHostId === host.id || selectedHostId === host.id;
          if (!route || !show) return null;
          return (
            <Polyline
              key={`route-${host.id}`}
              coordinates={route}
              strokeColor={getRouteColor(host.id)}
              strokeWidth={3}
              lineDashPattern={[10, 5]}
              geodesic
            />
          );
        })}

        {/* Drop zone markers (endpoint of each visible route) */}
        {hosts.map((host) => {
          const route = HOST_ROUTES[host.id];
          const show = showAllRoutes || showRouteForHostId === host.id || selectedHostId === host.id;
          if (!route || !show) return null;
          const dropCoord = route[route.length - 1];
          return (
            <Marker
              key={`drop-${host.id}`}
              coordinate={dropCoord}
              anchor={{ x: 0.5, y: 1 }}
              tracksViewChanges={false}
            >
              <View style={ms.dropMarker}>
                <Text style={ms.dropMarkerText}>📍</Text>
                <View style={ms.dropMarkerLabel}>
                  <Text style={ms.dropMarkerLabelText} numberOfLines={1}>
                    Drop
                  </Text>
                </View>
              </View>
            </Marker>
          );
        })}

        {/* ── Host markers ── */}
        {hosts.map((host) => {
          const coord = HOST_COORDINATES[host.id];
          if (!coord) return null;
          const isSelected = selectedHostId === host.id;
          const isWomen = host.isWomenOnly;
          const isBike = host.vehicleType === 'bike';

          return (
            <Marker
              key={host.id}
              coordinate={coord}
              anchor={{ x: 0.5, y: 0.5 }}
              onPress={() => {
                focusHost(host);
                onHostMarkerPress(host);
              }}
              tracksViewChanges={false}
            >
              <View style={[
                ms.hostPin,
                isSelected && ms.hostPinSelected,
                isWomen ? ms.hostPinWomen : isBike ? ms.hostPinBike : ms.hostPinCar,
              ]}>
                <Text style={ms.hostPinIcon}>{isBike ? '🏍' : '🚗'}</Text>
                {isSelected && (
                  <View style={ms.hostPinBadge}>
                    <Text style={ms.hostPinBadgeText}>{host.availableSeats}</Text>
                  </View>
                )}
              </View>
              <Callout tooltip onPress={() => onHostMarkerPress(host)}>
                <HostCallout host={host} />
              </Callout>
            </Marker>
          );
        })}

        {/* ── User location (custom) ── */}
        <Marker
          coordinate={USER_LOCATION}
          anchor={{ x: 0.5, y: 0.5 }}
          tracksViewChanges={false}
        >
          <View style={ms.userMarker}>
            <Animated.View style={[ms.userPulse, { transform: [{ scale: pulseAnim }] }]} />
            <View style={ms.userDot} />
          </View>
        </Marker>
      </MapView>

      {/* ── Floating controls ── */}

      {/* Right-side control cluster — recenter, zoom, satellite, routes */}
      <View style={ms.controlCluster}>
        {/* Map type toggle */}
        <TouchableOpacity
          style={ms.controlBtn}
          onPress={() => setMapType((t) => t === 'standard' ? 'satellite' : 'standard')}
          activeOpacity={0.8}
        >
          <Text style={ms.controlBtnIcon}>
            {mapType === 'standard' ? '🛰' : '🗺'}
          </Text>
        </TouchableOpacity>

        {/* Recenter */}
        <TouchableOpacity style={ms.controlBtn} onPress={recenter} activeOpacity={0.8}>
          <Text style={ms.controlBtnIcon}>◎</Text>
        </TouchableOpacity>

        {/* Zoom in */}
        <TouchableOpacity style={ms.controlBtn} onPress={zoomIn} activeOpacity={0.8}>
          <Text style={ms.controlBtnIcon}>＋</Text>
        </TouchableOpacity>

        {/* Zoom out */}
        <TouchableOpacity style={ms.controlBtn} onPress={zoomOut} activeOpacity={0.8}>
          <Text style={ms.controlBtnIcon}>－</Text>
        </TouchableOpacity>

        {/* Toggle all routes */}
        <TouchableOpacity
          style={[ms.controlBtn, showAllRoutes && ms.controlBtnActive]}
          onPress={() => setShowAllRoutes((v) => !v)}
          activeOpacity={0.8}
        >
          <Text style={[ms.controlBtnIcon, showAllRoutes && ms.controlBtnIconActive]}>
            ↗
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bottom-left: legend */}
      <View style={ms.legend} pointerEvents="none">
        <View style={ms.legendRow}>
          <View style={[ms.legendDot, { backgroundColor: Colors.primaryContainer }]} />
          <Text style={ms.legendText}>Car pool</Text>
        </View>
        <View style={ms.legendRow}>
          <View style={[ms.legendDot, { backgroundColor: Colors.secondary }]} />
          <Text style={ms.legendText}>Bike pool</Text>
        </View>
        <View style={ms.legendRow}>
          <View style={[ms.legendDot, { backgroundColor: Colors.womenAccent }]} />
          <Text style={ms.legendText}>Women-safe</Text>
        </View>
      </View>
    </View>
  );
};

const ms = StyleSheet.create({
  container: { flex: 1, position: 'relative' },
  map: { ...StyleSheet.absoluteFillObject },

  // Host pins
  hostPin: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  hostPinCar: { backgroundColor: Colors.primaryContainer },
  hostPinBike: { backgroundColor: Colors.secondary },
  hostPinWomen: { backgroundColor: Colors.womenAccent },
  hostPinSelected: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 4,
    borderColor: Colors.tertiaryFixedDim,
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 10,
  },
  hostPinIcon: { fontSize: 20 },
  hostPinBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.tertiaryFixedDim,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  hostPinBadgeText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.tertiary,
  },

  // Drop marker
  dropMarker: { alignItems: 'center' },
  dropMarkerText: { fontSize: 22 },
  dropMarkerLabel: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.full,
    marginTop: -4,
  },
  dropMarkerLabelText: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.onPrimary,
  },

  // User location
  userMarker: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userPulse: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.secondary + '35',
  },
  userDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.secondary,
    borderWidth: 2.5,
    borderColor: '#ffffff',
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 6,
  },

  // Zone badge — REMOVED (lives in HomeScreen top bar now)

  // Control cluster (right side) — sits above bottom sheet peek height (130px) + tab bar (~60px)
  controlCluster: {
    position: 'absolute',
    right: Spacing.md,
    bottom: 210,  // above sheet peek (130) + tab bar (~60) + breathing room
    gap: 8,
  },
  controlBtn: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  controlBtnActive: {
    backgroundColor: Colors.primaryContainer,
  },
  controlBtnIcon: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.onSurface,
    lineHeight: 22,
  },
  controlBtnIconActive: { color: Colors.onPrimary },

  // Legend — bottom left, above sheet peek
  legend: {
    position: 'absolute',
    bottom: 210,  // matches controlCluster
    left: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: Radius.md,
    padding: Spacing.sm,
    gap: 5,
    ...Shadow.sm,
  },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 9, height: 9, borderRadius: 5 },
  legendText: {
    fontFamily: Typography.label,
    fontSize: 10,
    color: Colors.onSurfaceVariant,
    fontWeight: '600',
  },
});
