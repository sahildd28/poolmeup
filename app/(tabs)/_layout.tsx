import { Tabs } from 'expo-router';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '@constants/theme';

interface TabIconProps {
  emoji: string;
  label: string;
  focused: boolean;
}

function TabIcon({ emoji, label, focused }: TabIconProps) {
  if (focused) {
    return (
      <View style={styles.activeTab}>
        <Text style={styles.activeIcon}>{emoji}</Text>
        <Text style={styles.activeLabel}>{label}</Text>
      </View>
    );
  }
  return (
    <View style={styles.inactiveTab}>
      <Text style={styles.inactiveIcon}>{emoji}</Text>
      <Text style={styles.inactiveLabel}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🗺" label="HOME" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: 'Community',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="👥" label="COMMUNITY" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="my-rides"
        options={{
          title: 'My Rides',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🚗" label="MY RIDES" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="👤" label="PROFILE" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: 'rgba(248, 249, 255, 0.96)',
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(195, 198, 209, 0.2)',
    paddingTop: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 28 : Spacing.lg,
    height: Platform.OS === 'ios' ? 88 : 68,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#121c28',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 8,
  },
  activeTab: {
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 6,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  activeIcon: { fontSize: 16 },
  activeLabel: {
    fontFamily: Typography.label,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.onPrimary,
    letterSpacing: 0.8,
  },
  inactiveTab: {
    alignItems: 'center',
    paddingVertical: 4,
    opacity: 0.45,
  },
  inactiveIcon: { fontSize: 20 },
  inactiveLabel: {
    fontFamily: Typography.label,
    fontSize: 8,
    fontWeight: '700',
    color: Colors.onSurface,
    letterSpacing: 0.6,
    marginTop: 2,
  },
});
