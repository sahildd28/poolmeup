import { useQuery } from '@tanstack/react-query';
import { hostService } from '@services/hostService';
import { useAuthStore } from '@store/authStore';
import { resolveZoneHosts } from '@utils/zoneLogic';

export function useHosts() {
  const user = useAuthStore((s) => s.user);

  const query = useQuery({
    queryKey: ['hosts', user?.zone, user?.company],
    queryFn: () => hostService.getActiveHosts(user?.zone ?? '', user?.company ?? ''),
    enabled: !!user,
    refetchInterval: 30_000, // poll every 30s until WebSocket is live
  });

  const zoneResult = query.data && user
    ? resolveZoneHosts(query.data, user)
    : null;

  return {
    hosts: zoneResult?.hosts ?? [],
    zoneMessage: zoneResult?.message ?? '',
    zoneMatchType: zoneResult?.matchType ?? 'global',
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}
