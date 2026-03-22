import { create } from 'zustand';
import { Host, UserRole, ActiveRide } from '@/types/models';

interface RideState {
  userRole: UserRole;
  isLiveHost: boolean;
  selectedHost: Host | null;
  activeRide: ActiveRide | null;

  setUserRole: (role: UserRole) => void;
  setIsLiveHost: (live: boolean) => void;
  setSelectedHost: (host: Host | null) => void;
  setActiveRide: (ride: ActiveRide | null) => void;
  endRide: () => void;
}

export const useRideStore = create<RideState>((set) => ({
  userRole: 'consumer',
  isLiveHost: false,
  selectedHost: null,
  activeRide: null,

  setUserRole: (role) => set({ userRole: role }),

  setIsLiveHost: (live) =>
    set((state) => ({
      isLiveHost: live,
      userRole: live ? 'host' : state.userRole,
    })),

  setSelectedHost: (host) => set({ selectedHost: host }),

  setActiveRide: (ride) => set({ activeRide: ride }),

  endRide: () =>
    set({ activeRide: null, selectedHost: null }),
}));
