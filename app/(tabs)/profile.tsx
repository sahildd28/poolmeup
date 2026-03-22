import { ProfileScreen } from "@components/profile/ProfileScreen";
import { useAuthStore } from "@store/authStore";
import { useRideStore } from "@store/rideStore";
import { router } from "expo-router";

export default function ProfileRoute() {
  const { logout } = useAuthStore();
  const { userRole, setUserRole, isLiveHost, setIsLiveHost } = useRideStore();

  const handleLogout = () => {
    logout();
    router.replace("/(auth)/login");
  };

  return (
    <ProfileScreen
      userRole={userRole}
      onRoleChange={setUserRole}
      onLogout={handleLogout}
      isLiveHost={isLiveHost}
      onGoOffline={() => setIsLiveHost(false)}
    />
  );
}
