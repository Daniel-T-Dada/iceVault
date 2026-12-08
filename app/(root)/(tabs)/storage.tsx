


import AttendantOperations from "@/components/dashboards/attendant/AttendantOperations";
import FarmerStorage from "@/components/dashboards/farmer/FarmerStorage";
import { useAuth } from "@/contexts/AuthContext";

const StorageOrOperationsScreen = () => {
  const { user } = useAuth();

  if (user?.role === "attendant") {
    return <AttendantOperations />;
  }

  return <FarmerStorage />;
};

export default StorageOrOperationsScreen;