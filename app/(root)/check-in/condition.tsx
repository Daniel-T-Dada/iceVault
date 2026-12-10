


import ConditionFooter from "@/components/dashboards/attendant/check-in/ConditionFooter";
import ConditionNotesPhotosCard from "@/components/dashboards/attendant/check-in/ConditionNotesPhotosCard";
import CheckInStepper from "@/components/dashboards/attendant/check-in/CheckInStepper";
import ProduceConditionCard from "@/components/dashboards/attendant/check-in/ProduceConditionCard";
import ProduceSummaryBanner from "@/components/dashboards/attendant/check-in/ProduceSummaryBanner";
import {
    ConditionPhotoItem,
    ProduceConditionRating,
} from "@/components/dashboards/attendant/check-in/types";
import AttendantHeader from "@/components/dashboards/attendant/home/AttendantHeader";
import {
    ATTENDANT_BOOKINGS,
    ATTENDANT_HUB_NAME,
    MAX_CONDITION_PHOTOS,
    PRODUCE_CONDITION_OPTIONS,
} from "@/constants/attendant";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useIceVaultStore } from "@/stores/useIceVaultStore";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProduceCheckInConditionScreen = () => {
    const { user } = useAuth();
    const bookings = useIceVaultStore((state) => state.attendantBookings);
    const params = useLocalSearchParams<{
        bookingId?: string;
        produceType?: string;
        actualReceived?: string;
        unit?: string;
        notes?: string;
        checkInDateTime?: string;
        attendantName?: string;
    }>();

    const booking = useMemo(() => {
        const source = bookings.length > 0 ? bookings : ATTENDANT_BOOKINGS;
        return source.find((item) => item.id === params.bookingId) ?? source[0];
    }, [bookings, params.bookingId]);

    const produceType = params.produceType || booking.produce;
    const actualReceived = params.actualReceived
        ? Number(params.actualReceived)
        : Math.max(booking.crates - 4, 1);
    const unit = params.unit || "Crates";

    const [condition, setCondition] = useState<ProduceConditionRating>("good");
    const [conditionNotes, setConditionNotes] = useState(
        "Produce is firm, clean and suitable for storage.",
    );
    const [photos, setPhotos] = useState<ConditionPhotoItem[]>([
        { id: "photo-initial-1", label: "Photo 1" },
    ]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleNotesChange = (text: string) => {
        setConditionNotes(text);
        if (errorMessage) {
            setErrorMessage(null);
        }
    };

    const handleAddPhoto = () => {
        if (photos.length >= MAX_CONDITION_PHOTOS) return;
        const nextIndex = photos.length + 1;
        setPhotos((prev) => [
            ...prev,
            { id: `photo-${Date.now()}`, label: `Photo ${nextIndex}` },
        ]);
    };

    const handleRemovePhoto = (id: string) => {
        setPhotos((prev) => prev.filter((item) => item.id !== id));
    };

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace({
                pathname: "/(root)/check-in",
                params: { bookingId: booking.id },
            } as unknown as Href);
        }
    };

    const handleContinueToReview = () => {
        if (!conditionNotes.trim()) {
            setErrorMessage("Please enter condition notes before continuing.");
            return;
        }

        router.push({
            pathname: "/(root)/check-in/review",
            params: {
                bookingId: booking.id,
                produceType,
                actualReceived: String(actualReceived),
                unit,
                receivingNotes: params.notes ?? "",
                checkInDateTime: params.checkInDateTime ?? "",
                attendantName:
                    params.attendantName ?? user?.fullName ?? "Chinedu Okafor",
                condition,
                conditionNotes: conditionNotes.trim(),
                photoCount: String(photos.length),
            },
        } as unknown as Href);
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
                    <CheckInStepper currentStep={2} />

                    <ProduceSummaryBanner
                        produceType={produceType}
                        farmerName={booking.farmerName}
                        actualReceived={actualReceived}
                        unit={unit}
                        bookingCode={booking.bookingCode}
                    />

                    <ProduceConditionCard
                        options={PRODUCE_CONDITION_OPTIONS}
                        selectedCondition={condition}
                        onSelectCondition={setCondition}
                    />

                    <ConditionNotesPhotosCard
                        notes={conditionNotes}
                        onChangeNotes={handleNotesChange}
                        photos={photos}
                        maxPhotos={MAX_CONDITION_PHOTOS}
                        onAddPhoto={handleAddPhoto}
                        onRemovePhoto={handleRemovePhoto}
                        errorMessage={errorMessage}
                    />
                </ScrollView>

                <ConditionFooter
                    onPressBack={handleBack}
                    onPressContinue={handleContinueToReview}
                />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default ProduceCheckInConditionScreen;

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
        paddingTop: 16,
        paddingBottom: 24,
        gap: 14,
    },
});