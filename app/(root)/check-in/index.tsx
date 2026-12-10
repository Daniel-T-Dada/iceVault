



import FilterPickerModal from "@/components/dashboards/attendant/bookings/FilterPickerModal";
import ArrivalSummaryCard from "@/components/dashboards/attendant/check-in/ArrivalSummaryCard";
import CheckInFooter from "@/components/dashboards/attendant/check-in/CheckInFooter";
import CheckInStepper from "@/components/dashboards/attendant/check-in/CheckInStepper";
import OnSiteTipCard from "@/components/dashboards/attendant/check-in/OnSiteTipCard";
import ProduceCheckInFormCard from "@/components/dashboards/attendant/check-in/ProduceCheckInFormCard";
import { CheckInDetailsFormState } from "@/components/dashboards/attendant/check-in/types";
import VerifiedBookingBanner from "@/components/dashboards/attendant/check-in/VerifiedBookingBanner";
import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
    PRODUCE_TYPE_OPTIONS,
    STORAGE_UNIT_OPTIONS,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const formatCurrentDateTime = (): string => {
    const now = new Date();
    const datePart = now.toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
    });
    const timePart = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });
    return `${datePart}, ${timePart}`;
};

const ProduceCheckInDetailsScreen = () => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();

    const booking = useMemo(() => {
        const source = bookings.length > 0 ? bookings : ATTENDANT_BOOKINGS;
        return source.find((item) => item.id === bookingId) ?? source[0];
    }, [bookingId, bookings]);

    const [form, setForm] = useState<CheckInDetailsFormState>({
        customerName: booking.farmerName,
        produceType: booking.produce,
        reservedQuantity: booking.crates,
        actualReceived: Math.max(booking.crates - 4, 1),
        unit: "Crates",
        attendantName: user?.fullName || "Chinedu Okafor",
        checkInDateTime: formatCurrentDateTime(),
        additionalNotes: "",
    });

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setForm((prev) => ({
            ...prev,
            customerName: booking.farmerName,
            produceType: booking.produce,
            reservedQuantity: booking.crates,
            actualReceived: Math.max(booking.crates - 4, 1),
        }));
    }, [booking.id, booking.farmerName, booking.produce, booking.crates]);

    const [activePicker, setActivePicker] = useState<"produce" | "unit" | null>(
        null,
    );
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const updateField = <K extends keyof CheckInDetailsFormState>(
        key: K,
        value: CheckInDetailsFormState[K],
    ) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errorMessage) {
            setErrorMessage(null);
        }
    };

    const handleContinueToCondition = () => {
        if (form.actualReceived <= 0) {
            setErrorMessage("Actual received quantity must be at least 1.");
            return;
        }

        if (!form.checkInDateTime.trim()) {
            setErrorMessage("Please confirm the check-in date and time.");
            return;
        }

        if (!form.additionalNotes.trim()) {
            setErrorMessage(
                "Please add delivery or receiving notes before continuing.",
            );
            return;
        }

        router.push({
            pathname: "/(root)/check-in/condition",
            params: {
                bookingId: booking.id,
                produceType: form.produceType,
                actualReceived: String(form.actualReceived),
                unit: form.unit,
                notes: form.additionalNotes.trim(),
                checkInDateTime: form.checkInDateTime.trim(),
                attendantName: form.attendantName.trim(),
            },
        } as unknown as Href);
    };

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/(tabs)/bookings");
        }
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <AttendantHeader
                hubName={ATTENDANT_HUB_NAME}
                fullName={user?.fullName || "Kabiru"}
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                style={styles.flex}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <Pressable
                        accessibilityRole="button"
                        hitSlop={8}
                        onPress={handleBack}
                        style={({ pressed }) => [
                            styles.backRow,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons name="arrow-back" size={16} color={Colors.primary} />
                        <Text style={styles.backText}>Back</Text>
                    </Pressable>

                    <CheckInStepper currentStep={1} />

                    <VerifiedBookingBanner booking={booking} />

                    <ArrivalSummaryCard booking={booking} />

                    <ProduceCheckInFormCard
                        form={form}
                        onChangeField={updateField}
                        onPressProduceType={() => setActivePicker("produce")}
                        onPressUnit={() => setActivePicker("unit")}
                        errorMessage={errorMessage}
                    />

                    <OnSiteTipCard />
                </ScrollView>

                <CheckInFooter onPrimaryPress={handleContinueToCondition} />
            </KeyboardAvoidingView>

            <FilterPickerModal
                visible={activePicker === "produce"}
                title="Select Produce Type"
                options={PRODUCE_TYPE_OPTIONS}
                selectedValue={form.produceType}
                onSelect={(value) => updateField("produceType", value)}
                onClose={() => setActivePicker(null)}
            />

            <FilterPickerModal
                visible={activePicker === "unit"}
                title="Select Unit"
                options={STORAGE_UNIT_OPTIONS}
                selectedValue={form.unit}
                onSelect={(value) => updateField("unit", value)}
                onClose={() => setActivePicker(null)}
            />
        </SafeAreaView>
    );
};

export default ProduceCheckInDetailsScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    flex: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 18,
        paddingTop: 14,
        paddingBottom: 24,
        gap: 14,
    },
    backRow: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
    },
    backText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.75,
    },
});