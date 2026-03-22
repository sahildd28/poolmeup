import { router } from 'expo-router';
import { HostSetupScreen } from '@components/host/HostSetupScreen';
import { useRideStore } from '@store/rideStore';

export default function HostSetupRoute() {
  const { setIsLiveHost, setUserRole } = useRideStore();

  const handleGoLive = () => {
    setIsLiveHost(true);
    setUserRole('host');
    router.replace('/(tabs)');
  };

  const handleCancel = () => {
    setUserRole('consumer');
    router.back();
  };

  return <HostSetupScreen onGoLive={handleGoLive} onCancel={handleCancel} />;
}
