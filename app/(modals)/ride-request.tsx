import { router } from 'expo-router';
import { RideRequestScreen } from '@components/rides/RideRequestScreen';
import { useRideStore } from '@store/rideStore';

export default function RideRequestRoute() {
  const { selectedHost } = useRideStore();

  if (!selectedHost) {
    router.back();
    return null;
  }

  const handleConfirmed = () => {
    router.replace('/(modals)/active-ride');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <RideRequestScreen
      host={selectedHost}
      onBack={handleBack}
      onConfirmed={handleConfirmed}
    />
  );
}
