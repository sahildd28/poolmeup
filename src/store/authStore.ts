import { create } from 'zustand';
import { User } from '@/types/models';
import { currentUser } from '@constants/mockData';

interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  login: (user?: User) => void;
  logout: () => void;
  updateUser: (partial: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user: null,

  login: (user = currentUser) =>
    set({ isLoggedIn: true, user }),

  logout: () =>
    set({ isLoggedIn: false, user: null }),

  updateUser: (partial) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...partial } : null,
    })),
}));
