import { Host } from "@/types/models";
import { HomeScreen } from "@components/home/HomeScreen";
import { useRideStore } from "@store/rideStore";
import { router } from "expo-router";

export default function HomeRoute() {
  const { userRole, setUserRole, setSelectedHost } = useRideStore();

  const handleRoleSwitch = (role: "host" | "consumer") => {
    setUserRole(role);
    if (role === "host") {
      router.push("/(modals)/host-setup");
    }
  };

  const handleRequestRide = (host: Host) => {
    setSelectedHost(host);
    router.push("/(modals)/ride-request");
  };

  return (
    <HomeScreen
      userRole={userRole}
      onRoleSwitch={handleRoleSwitch}
      onRequestRide={handleRequestRide}
    />
  );
}
