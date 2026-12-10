


import AttendantOperations from "@/components/dashboards/attendant/AttendantOperations";
import FarmerStorage from "@/components/dashboards/farmer/FarmerStorage";
import OperatorPlaceholderScreen from "@/components/dashboards/operator/OperatorPlaceholderScreen";
import { useAuth } from "@/contexts/AuthContext";

const StorageOrInventoryScreen = () => {
  const { user } = useAuth();

  switch (user?.role) {
    case "attendant":
      return <AttendantOperations />;
    case "operator":
      return (
        <OperatorPlaceholderScreen
          title="Inventory"
          subtitle="Cold room stock levels, crate distribution, and storage capacity will appear here."
        />
      );
    case "farmer":
    default:
      return <FarmerStorage />;
  }
};

export default StorageOrInventoryScreen;
