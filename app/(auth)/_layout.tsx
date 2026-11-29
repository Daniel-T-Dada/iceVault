import { useAuth } from "@/contexts/AuthContext";
import { Redirect, Stack, useSegments } from "expo-router";

const AuthLayout = () => {
  const { isAuthenticated, isLoading, isJustVerified } = useAuth();
  const segments = useSegments()

  const isVerificationRoute = segments[1] === 'verification';

  if (!isLoading && isAuthenticated && !isJustVerified && !isVerificationRoute) {
    return <Redirect href="/(root)/(tabs)/dashboard" />;
  }


  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="otp" />
      <Stack.Screen name="verification" />
    </Stack>
  );
};

export default AuthLayout;
