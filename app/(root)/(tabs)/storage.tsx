


import FarmerColdRooms from "@/components/dashboards/farmer/FarmerBookings";
import FarmerStorage from "@/components/dashboards/farmer/FarmerStorage";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const StorageScreen = () => {
  const { user } = useAuth();

  if (user?.role === "attendant") {
    return (
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.title}>Operations &amp; Storage</Text>
        </View>
      </SafeAreaView>
    );
  }

  return <FarmerStorage/>
};

export default StorageScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.surfaceLow,
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.onSurface,
  },
});