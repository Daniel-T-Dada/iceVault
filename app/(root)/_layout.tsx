import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { FarmerProvider } from "@/contexts/FarmerContext";
import { Redirect, Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";

const Layout = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.mintBg,
        }}
      >
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    )
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/sign-in" />;
  }
  return (
    <FarmerProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="profile" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="check-out" />
      </Stack>
    </FarmerProvider>
  );
};

export default Layout;

