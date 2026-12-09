


import CheckInStepper from "@/components/dashboards/attendant/check-in/CheckInStepper";
import ConditionFooter from "@/components/dashboards/attendant/check-in/ConditionFooter";
import QuantityMismatchBanner from "@/components/dashboards/attendant/check-in/QuantityMismatchBanner";
import ReviewHeaderBar from "@/components/dashboards/attendant/check-in/ReviewHeaderBar";
import ReviewSectionCard from "@/components/dashboards/attendant/check-in/ReviewSectionCard";
import { ProduceConditionRating } from "@/components/dashboards/attendant/check-in/types";
import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
    PRODUCE_CONDITION_OPTIONS,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { USE_MOCK_AUTH } from "@/services/api/config";
import { storageService } from "@/services/storage/storageService";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const formatReviewTimestamp = (raw?: string): string => {
    if (!raw?.trim()) {
        return "24 Nov 2026 · 10:32 AM";
    }

    const [datePart, timePart] = raw.split(",").map((part) => part.trim());
    const datePieces = datePart?.split("/");

    if (datePieces?.length === 3 && timePart) {
        const monthIndex = Number(datePieces[0]) - 1;
        const day = Number(datePieces[1]);
        const year = Number(datePieces[2]);
        const parsed = new Date(year, monthIndex, day);

        if (!Number.isNaN(parsed.getTime())) {
            const formattedDate = parsed.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            });
            return `${formattedDate} · ${timePart}`;
        }
    }

    return raw.replace(",", " ·");
};

const ProduceCheckInReviewScreen = () => {
    const { user } = useAuth();
    const params = useLocalSearchParams<{
        bookingId?: string;
        produceType?: string;
        actualReceived?: string;
        unit?: string;
        receivingNotes?: string;
        checkInDateTime?: string;
        attendantName?: string;
        condition?: ProduceConditionRating;
        conditionNotes?: string;
        photoCount?: string;
    }>();

    const booking = useMemo(() => {
        return (
            ATTENDANT_BOOKINGS.find((item) => item.id === params.bookingId) ??
            ATTENDANT_BOOKINGS[0]
        );
    }, [params.bookingId]);

    const produceType = params.produceType || booking.produce;
    const actualReceived = params.actualReceived
        ? Number(params.actualReceived)
        : Math.max(booking.crates - 4, 1);
    const unit = params.unit || "Crates";
    const unitLower = unit.toLowerCase();

    const conditionLabel =
        PRODUCE_CONDITION_OPTIONS.find((opt) => opt.value === params.condition)
            ?.label ?? "Good";

    const conditionNotes =
        params.conditionNotes?.trim() ||
        "Produce is firm, clean and suitable for storage.";

    const formattedCheckInTime = formatReviewTimestamp(params.checkInDateTime);

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace({
                pathname: "/(root)/check-in/condition",
                params: { bookingId: booking.id },
            } as unknown as Href);
        }
    };

    const handleEditDetails = () => {
        router.navigate({
            pathname: "/(root)/check-in",
            params: { bookingId: booking.id },
        } as unknown as Href);
    };

    const handleEditCondition = () => {
        handleBack();
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleConfirmCheckIn = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        try {
            if (!USE_MOCK_AUTH) {
                await storageService.checkIn({
                    bookingId: booking.id,
                    produceCondition: params.condition ?? "good",
                    crateCount: actualReceived,
                    notes: conditionNotes,
                });
            }

            router.push({
                pathname: "/(root)/check-in/confirmed",
                params: {
                    bookingId: booking.id,
                    produceType,
                    actualReceived: String(actualReceived),
                    unit,
                    checkInDateTime: params.checkInDateTime ?? "",
                    attendantName:
                        params.attendantName ?? user?.fullName ?? "Chinedu Okafor",
                    condition: params.condition ?? "good",
                    conditionNotes,
                    photoCount: params.photoCount ?? "1",
                },
            } as unknown as Href);
        } catch (error) {
            Alert.alert(
                "Check-in failed",
                error instanceof Error
                    ? error.message
                    : "Unable to complete check-in. Please try again.",
            );
        } finally {
            setIsSubmitting(false);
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

            <ReviewHeaderBar
                bookingCode={booking.bookingCode}
                onPressBack={handleBack}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <CheckInStepper currentStep={3} />

                <QuantityMismatchBanner
                    reservedQuantity={booking.crates}
                    actualReceived={actualReceived}
                    unit={unit}
                />

                {/* Customer & booking */}
                <ReviewSectionCard
                    title="Customer & booking"
                    onPressEdit={handleEditDetails}
                >
                    <View style={styles.twoColRow}>
                        <View style={styles.col}>
                            <Text style={styles.fieldLabel}>Customer</Text>
                            <Text style={styles.fieldValue}>{booking.farmerName}</Text>
                        </View>

                        <View style={styles.col}>
                            <Text style={styles.fieldLabel}>Reference</Text>
                            <Text style={styles.fieldValue}>{booking.bookingCode}</Text>
                        </View>
                    </View>

                    <View style={styles.singleRow}>
                        <Text style={styles.fieldLabel}>Produce</Text>
                        <Text style={styles.fieldValue}>{produceType}</Text>
                    </View>
                </ReviewSectionCard>

                {/* Quantity received */}
                <ReviewSectionCard
                    title="Quantity received"
                    onPressEdit={handleEditDetails}
                >
                    <View style={styles.twoColRow}>
                        <View style={styles.col}>
                            <Text style={styles.fieldLabel}>Reserved</Text>
                            <Text style={styles.fieldValue}>
                                {booking.crates} {unitLower}
                            </Text>
                        </View>

                        <View style={styles.col}>
                            <Text style={styles.fieldLabel}>Actual</Text>
                            <Text style={styles.fieldValue}>
                                {actualReceived} {unitLower}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.singleRow}>
                        <Text style={styles.fieldLabel}>Check-in time</Text>
                        <Text style={styles.fieldValue}>{formattedCheckInTime}</Text>
                    </View>
                </ReviewSectionCard>

                {/* Condition assessment */}
                <ReviewSectionCard
                    title="Condition assessment"
                    onPressEdit={handleEditCondition}
                >
                    <View style={styles.conditionBlock}>
                        <Text style={styles.conditionTitle}>{conditionLabel}</Text>
                        <Text style={styles.conditionNotes}>{conditionNotes}</Text>
                    </View>
                </ReviewSectionCard>
            </ScrollView>

            <ConditionFooter
                continueLabel="Confirm check-in"
                onPressBack={handleBack}
                onPressContinue={handleConfirmCheckIn}
            />
        </SafeAreaView>
    );
};

export default ProduceCheckInReviewScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 24,
        gap: 14,
    },
    twoColRow: {
        flexDirection: "row",
        gap: 16,
    },
    col: {
        flex: 1,
        gap: 3,
    },
    singleRow: {
        gap: 3,
    },
    fieldLabel: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    fieldValue: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    conditionBlock: {
        gap: 6,
    },
    conditionTitle: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    conditionNotes: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
    },
});