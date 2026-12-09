import { AuthProvider } from "@/contexts/AuthContext";
import { FarmerProvider } from "@/contexts/FarmerContext";
import { OperatorProvider } from "@/contexts/OperatorContext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

const RootLayout = () => {
  return (
    <>
      <AuthProvider>
        <OperatorProvider>
          <FarmerProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen
            name="index"
          />
          <Stack.Screen
            name="(auth)"
          />
          <Stack.Screen
            name="(root)"
          />
        </Stack>
          </FarmerProvider>
        </OperatorProvider>
      </AuthProvider>
    </>
  );
};

export default RootLayout;
