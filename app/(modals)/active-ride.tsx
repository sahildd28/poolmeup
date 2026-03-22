import { router } from 'expo-router';
import { ActiveRideScreen } from '@components/rides/ActiveRideScreen';
import { useRideStore } from '@store/rideStore';
import { generateRideCode } from '@utils/zoneLogic';

const RIDE_CODE = generateRideCode();

export default function ActiveRideRoute() {
  const { selectedHost, setSelectedHost } = useRideStore();

  if (!selectedHost) {
    router.replace('/(tabs)/my-rides');
    return null;
  }

  const handleEndRide = () => {
    setSelectedHost(null);
    router.replace('/(tabs)/my-rides');
  };

  return (
    <ActiveRideScreen
      hostName={selectedHost.user.name}
      hostInitials={selectedHost.user.initials}
      hostVehicle={selectedHost.vehicleModel}
      dropZone={selectedHost.dropZone}
      departureTime={selectedHost.departureTime}
      rideCode={RIDE_CODE}
      onEndRide={handleEndRide}
    />
  );
}
