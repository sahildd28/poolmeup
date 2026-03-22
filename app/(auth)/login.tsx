import { router } from 'expo-router';
import { LoginScreen } from '@components/auth/LoginScreen';
import { useAuthStore } from '@store/authStore';

export default function LoginRoute() {
  const login = useAuthStore((s) => s.login);

  const handleLogin = () => {
    login();
    router.replace('/(tabs)');
  };

  return <LoginScreen onLogin={handleLogin} />;
}
