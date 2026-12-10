



import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import LookupFooter from "@/components/dashboards/attendant/lookup/LookupFooter";
import LookupSearchCard from "@/components/dashboards/attendant/lookup/LookupSearchCard";
import LookupStepper from "@/components/dashboards/attendant/lookup/LookupStepper";
import { ATTENDANT_BOOKINGS, ATTENDANT_HUB_NAME } from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BookingLookupScreen = () => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const [query, setQuery] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleQueryChange = (text: string) => {
        setQuery(text);
        if (errorMessage) {
            setErrorMessage(null);
        }
    };

    const handleSearchBooking = () => {
        const trimmed = query.trim();

        if (!trimmed) {
            setErrorMessage("Enter a booking code, customer name, or phone number.");
            return;
        }

        const source = bookings.length > 0 ? bookings : ATTENDANT_BOOKINGS;
        const normalizedQuery = trimmed.toLowerCase();
        const digitsOnlyQuery = trimmed.replace(/\s+/g, "");

        const matchedBooking = source.find((booking) => {
            const normalizedPhone = booking.phoneNumber.replace(/\s+/g, "");
            return (
                booking.bookingCode.toLowerCase() === normalizedQuery ||
                booking.bookingCode.toLowerCase().includes(normalizedQuery) ||
                booking.farmerName.toLowerCase().includes(normalizedQuery) ||
                (digitsOnlyQuery.length >= 4 &&
                    normalizedPhone.includes(digitsOnlyQuery))
            );
        });

        if (!matchedBooking) {
            setErrorMessage(
                `No booking found matching "${trimmed}". Check the code or try a customer name.`,
            );
            return;
        }

        router.push({
            pathname: "/(root)/booking-lookup/verify" as never,
            params: { bookingId: matchedBooking.id },
        });
    };

    const handleBackToBookings = () => {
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
                    <LookupStepper currentStep={1} />

                    <View style={styles.titleBlock}>
                        <Text style={styles.title}>Find a booking</Text>
                        <Text style={styles.subtitle}>
                            Search the register before accepting produce.
                        </Text>
                    </View>

                    <LookupSearchCard
                        value={query}
                        onChangeText={handleQueryChange}
                        onSubmitEditing={handleSearchBooking}
                        errorMessage={errorMessage}
                    />
                </ScrollView>

                <LookupFooter
                    onSearch={handleSearchBooking}
                    onBack={handleBackToBookings}
                />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default BookingLookupScreen;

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
        paddingTop: 18,
        paddingBottom: 24,
        gap: 20,
    },
    titleBlock: {
        gap: 4,
    },
    title: {
        fontSize: 26,
        lineHeight: 32,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "400",
        color: Colors.outline,
    },
});