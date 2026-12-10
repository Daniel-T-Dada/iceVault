


import OperatorHeader from "@/components/dashboards/operator/OperatorHeader";
import FacilityVerificationView from "@/components/dashboards/operator/onboarding/FacilityVerificationView";
import RegisterFacilityView from "@/components/dashboards/operator/onboarding/RegisterFacilityView";
import type { RegisterFacilityInput } from "@/components/dashboards/operator/types";
import { Colors } from "@/constants/theme";
import { useOperator } from "@/contexts/OperatorContext";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const OperatorFacilities = () => {
    const { verificationStatus, registerFacility } = useOperator();

    const handleSubmitFacility = async (payload: RegisterFacilityInput) => {
        await registerFacility(payload);
    };

    const handleBackToDashboard = () => {
        router.replace("/(root)/(tabs)/dashboard");
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <OperatorHeader
                onPressNotifications={() =>
                    router.push("/(root)/notifications" as unknown as Href)
                }
                onPressProfile={() => router.push("/(root)/profile" as unknown as Href)}
            />

            {verificationStatus === "none" ? (
                <RegisterFacilityView
                    onSubmit={handleSubmitFacility}
                    onCancel={handleBackToDashboard}
                />
            ) : (
                <FacilityVerificationView onBackToDashboard={handleBackToDashboard} />
            )}
        </SafeAreaView>
    );
};

export default OperatorFacilities;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
});