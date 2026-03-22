import { useQuery } from '@tanstack/react-query';
import { rideService } from '@services/rideService';
import { useAuthStore } from '@store/authStore';

export function useRideHistory() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery({
    queryKey: ['rides', userId],
    queryFn: () => rideService.getRideHistory(userId!),
    enabled: !!userId,
  });
}
