// Typed route params for Expo Router typed routes
// These mirror what gets passed via router.push() params

export type RootRoutes = {
  '/': undefined;
  '/(auth)/login': undefined;
  '/(auth)/signup': undefined;
  '/(tabs)': undefined;
  '/(tabs)/community': undefined;
  '/(tabs)/my-rides': undefined;
  '/(tabs)/profile': undefined;
  '/(modals)/host-setup': undefined;
  '/(modals)/ride-request': undefined;
  '/(modals)/active-ride': undefined;
};

// Deep link URL params (from expo-router useLocalSearchParams)
export type HostSetupParams = Record<string, never>;
export type RideRequestParams = Record<string, never>;
export type ActiveRideParams = Record<string, never>;
