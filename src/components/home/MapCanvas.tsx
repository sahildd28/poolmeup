import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors, Typography } from '@constants/theme';

const { height } = Dimensions.get('window');
export const MAP_HEIGHT = height * 0.50;

export const MapCanvas: React.FC = () => (
  <View style={s.map}>
    {/* Road grid */}
    <View style={[s.road, s.roadH, { top: '30%' }]} />
    <View style={[s.road, s.roadH, { top: '55%' }]} />
    <View style={[s.road, s.roadH, { top: '75%' }]} />
    <View style={[s.road, s.roadV, { left: '25%' }]} />
    <View style={[s.road, s.roadV, { left: '55%' }]} />
    <View style={[s.road, s.roadV, { left: '78%' }]} />

    {/* IT Park block */}
    <View style={s.itBlock}>
      <Text style={s.itLabel}>NESCO IT PARK</Text>
    </View>

    {/* Zone bubble */}
    <View style={s.zoneBubble}>
      <Text style={s.zoneLabel}>TCS OLYMPUS ZONE</Text>
    </View>

    {/* Host pins */}
    <View style={[s.pin, s.pinCar, { top: '28%', left: '52%' }]}>
      <Text style={s.pinIcon}>🚗</Text>
    </View>
    <View style={[s.pin, s.pinBike, { top: '48%', left: '30%' }]}>
      <Text style={s.pinIcon}>🏍</Text>
    </View>
    <View style={[s.pin, s.pinCar, { top: '22%', left: '72%' }]}>
      <Text style={s.pinIcon}>🚗</Text>
    </View>

    {/* User location dot */}
    <View style={s.userWrap}>
      <View style={s.userRing} />
      <View style={s.userDot} />
    </View>

    {/* TODO: Replace this entire component with:
        <MapView style={{ flex: 1 }} provider={PROVIDER_GOOGLE} initialRegion={{ ... }}>
          {activeHosts.map(host => <Marker key={host.id} coordinate={...} />)}
          <Circle center={userCoord} radius={zoneRadiusM} ... />
        </MapView>
    */}
  </View>
);

const s = StyleSheet.create({
  map: { width: '100%', height: MAP_HEIGHT, backgroundColor: '#e8f0e8', position: 'relative', overflow: 'hidden' },
  road: { position: 'absolute', backgroundColor: '#c8d5c8' },
  roadH: { left: 0, right: 0, height: 7 },
  roadV: { top: 0, bottom: 0, width: 6 },
  itBlock: { position: 'absolute', top: '10%', left: '28%', width: '35%', height: '18%', backgroundColor: '#b8c8b8', borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  itLabel: { fontFamily: Typography.label, fontSize: 8, fontWeight: '700', color: '#3a4a3a', letterSpacing: 0.5 },
  zoneBubble: { position: 'absolute', top: '42%', left: '20%', width: '55%', height: '28%', backgroundColor: Colors.primaryContainer + '28', borderWidth: 2, borderColor: Colors.primaryContainer + '50', borderRadius: 80, alignItems: 'center', justifyContent: 'center' },
  zoneLabel: { fontFamily: Typography.label, fontSize: 9, fontWeight: '800', color: Colors.primaryContainer, letterSpacing: 1.5, textAlign: 'center' },
  pin: { position: 'absolute', width: 38, height: 38, borderRadius: 19, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 4 },
  pinCar: { backgroundColor: Colors.primaryContainer },
  pinBike: { backgroundColor: Colors.secondary },
  pinIcon: { fontSize: 16 },
  userWrap: { position: 'absolute', top: '46%', left: '44%', width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  userRing: { position: 'absolute', width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.secondary + '30' },
  userDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: Colors.secondary },
});
