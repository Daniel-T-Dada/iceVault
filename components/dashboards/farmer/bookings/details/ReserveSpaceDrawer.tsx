


import { Colors } from "@/constants/theme";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type {
    ColdRoomFacility,
    ConfirmedFarmerBooking,
    FarmerBookingDraft,
    FarmerPaymentMethod,
    FarmerSearchFilters,
    ReservationDrawerStep,
    ReserveDrawerView,
} from "../types";
import BookingConfirmedDrawerStep from "./BookingConfirmedDrawerStep";
import BookingDetailsDrawerStep from "./BookingDetailsDrawerStep";
import DrawerStepIndicator from "./DrawerStepIndicator";
import PaymentDrawerStep from "./PaymentDrawerStep";
import ReviewBookingDrawerStep from "./ReviewBookingDrawerStep";

interface ReserveSpaceDrawerProps {
    visible: boolean;
    room: ColdRoomFacility;
    initialFilters: FarmerSearchFilters;
    bookingDraft: FarmerBookingDraft | null;
    onSaveDraft: (draft: FarmerBookingDraft) => void;
    onConfirmBooking: (
        room: ColdRoomFacility,
        draft: FarmerBookingDraft,
        method: FarmerPaymentMethod,
    ) => Promise<ConfirmedFarmerBooking>;
    onClose: () => void;
}

const getProgressStep = (view: ReserveDrawerView): ReservationDrawerStep => {
    switch (view) {
        case "details":
        case "review":
            return 1;
        case "payment":
            return 2;
        case "confirmed":
            return 3;
    }
};

const ReserveSpaceDrawer = ({
    visible,
    room,
    initialFilters,
    bookingDraft,
    onSaveDraft,
    onConfirmBooking,
    onClose,
}: ReserveSpaceDrawerProps) => {
    const insets = useSafeAreaInsets();
    const [view, setView] = useState<ReserveDrawerView>("details");
    const [activeDraft, setActiveDraft] = useState<FarmerBookingDraft | null>(
        bookingDraft,
    );
    const [confirmedBooking, setConfirmedBooking] =
        useState<ConfirmedFarmerBooking | null>(null);

    useEffect(() => {
        if (visible) {
            setView("details");
            setActiveDraft(bookingDraft);
            setConfirmedBooking(null);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible]);

    const currentDraft = activeDraft ?? bookingDraft;

    const handleProceedToReview = (draft: FarmerBookingDraft) => {
        setActiveDraft(draft);
        onSaveDraft(draft);
        setView("review");
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleConfirmPayment = async (method: FarmerPaymentMethod) => {
        if (!currentDraft || isSubmitting) return;
        setIsSubmitting(true);
        try {
            const createdBooking = await onConfirmBooking(room, currentDraft, method);
            setConfirmedBooking(createdBooking);
            setView("confirmed");
        } catch (error) {
            Alert.alert(
                "Booking failed",
                error instanceof Error
                    ? error.message
                    : "Unable to complete booking. Please try again.",
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleViewInStorage = () => {
        onClose();
        router.replace("/(root)/(tabs)/storage");
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            statusBarTranslucent
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <Pressable
                    accessibilityLabel="Dismiss reservation drawer"
                    accessibilityRole="button"
                    onPress={onClose}
                    style={StyleSheet.absoluteFill}
                />

                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                    style={styles.sheetWrapper}
                >
                    <View
                        style={[
                            styles.sheet,
                            { paddingBottom: Math.max(insets.bottom, 20) },
                        ]}
                    >
                        <DrawerStepIndicator
                            currentStep={getProgressStep(view)}
                            onClose={onClose}
                        />

                        <ScrollView
                            bounces={false}
                            contentContainerStyle={styles.scrollBody}
                            keyboardShouldPersistTaps="handled"
                            showsVerticalScrollIndicator={false}
                        >
                            {view === "details" ? (
                                <BookingDetailsDrawerStep
                                    room={room}
                                    initialFilters={initialFilters}
                                    existingDraft={currentDraft}
                                    onProceedToReview={handleProceedToReview}
                                />
                            ) : null}

                            {view === "review" && currentDraft ? (
                                <ReviewBookingDrawerStep
                                    room={room}
                                    draft={currentDraft}
                                    onEditDetails={() => setView("details")}
                                    onProceedToPayment={() => setView("payment")}
                                />
                            ) : null}

                            {view === "payment" && currentDraft ? (
                                <PaymentDrawerStep
                                    draft={currentDraft}
                                    onBackToReview={() => setView("review")}
                                    onConfirmPayment={handleConfirmPayment}
                                />
                            ) : null}

                            {view === "confirmed" && confirmedBooking ? (
                                <BookingConfirmedDrawerStep
                                    booking={confirmedBooking}
                                    onViewInStorage={handleViewInStorage}
                                />
                            ) : null}
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};

export default ReserveSpaceDrawer;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.52)",
        justifyContent: "flex-end",
    },
    sheetWrapper: {
        maxHeight: "90%",
    },
    sheet: {
        backgroundColor: Colors.surface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 18,
        gap: 14,
    },
    scrollBody: {
        paddingBottom: 6,
    },
});