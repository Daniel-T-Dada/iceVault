import { useAuth } from "@/contexts/AuthContext";
import { useOperator } from "@/contexts/OperatorContext";
import { Redirect, Stack, useSegments, type Href } from "expo-router";

const AuthLayout = () => {
  const { user, isAuthenticated, isLoading, isJustVerified } = useAuth();
  const { verificationStatus } = useOperator();
  const segments = useSegments();

  const isVerificationRoute = segments[1] === "verification";

  if (!isLoading && isAuthenticated && !isJustVerified && !isVerificationRoute) {
    if (user?.role === "operator" && verificationStatus === "none") {
      return <Redirect href={"/(root)/facility-onboarding" as Href} />;
    }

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