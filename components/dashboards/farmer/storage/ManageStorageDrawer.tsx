


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CheckoutRequestedDrawerStep from "./CheckoutRequestedDrawerStep";
import ExtendStorageDrawerStep from "./ExtendStorageDrawerStep";
import RequestCheckoutDrawerStep from "./RequestCheckoutDrawerStep";
import StorageExtendedDrawerStep from "./StorageExtendedDrawerStep";
import type {
    FarmerStorageRecord,
    ManageStorageDrawerView,
    StorageExtensionReceipt,
} from "./types";

interface ManageStorageDrawerProps {
    visible: boolean;
    record: FarmerStorageRecord | null;
    onClose: () => void;
    onConfirmExtension: (
        record: FarmerStorageRecord,
        extraDays: number,
        additionalFee: number,
    ) =>
        | { previousCheckout: string; newCheckout: string }
        | null
        | Promise<{ previousCheckout: string; newCheckout: string } | null>;
    onRequestEarlyCheckout: (
        record: FarmerStorageRecord,
    ) => void | Promise<void>;
    onBackToDashboard: () => void;
}

const getStatusBadgeLabel = (status: FarmerStorageRecord["status"]): string => {
    switch (status) {
        case "checked-in":
            return "Checked in";
        case "completed":
            return "Completed";
        case "confirmed":
        default:
            return "Booking confirmed";
    }
};

const parsePeriodDates = (
    storagePeriod: string,
): { start: string; end: string } => {
    const parts = storagePeriod.split(" - ");
    return {
        start: parts[0]?.trim() || storagePeriod,
        end: parts[1]?.trim() || storagePeriod,
    };
};

const getTopEyebrow = (view: ManageStorageDrawerView): string | null => {
    switch (view) {
        case "manage":
            return "MY STORAGE";
        case "checkout_review":
            return "REQUEST CHECK-OUT";
        default:
            return null;
    }
};

const ManageStorageDrawer = ({
    visible,
    record,
    onClose,
    onConfirmExtension,
    onRequestEarlyCheckout,
    onBackToDashboard,
}: ManageStorageDrawerProps) => {
    const insets = useSafeAreaInsets();
    const [view, setView] = useState<ManageStorageDrawerView>("manage");
    const [extensionReceipt, setExtensionReceipt] =
        useState<StorageExtensionReceipt | null>(null);

    useEffect(() => {
        if (visible) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setView("manage");
            setExtensionReceipt(null);
        }
    }, [visible, record?.id]);

    if (!record) return null;

    const isCheckedIn = record.status === "checked-in";
    const isCheckoutRequested = Boolean(record.earlyCheckoutRequested);
    const parsedDates = parsePeriodDates(record.storagePeriod);
    const checkInDisplay = record.checkInDateLabel ?? parsedDates.start;
    const storageEndsDisplay = record.checkOutDateLabel ?? parsedDates.end;
    const extensionDays = record.availableExtensionDays ?? 5;
    const topEyebrow = getTopEyebrow(view);

    const detailRows = [
        { label: "Check-in", value: checkInDisplay },
        { label: "Storage ends", value: storageEndsDisplay },
        { label: "Amount paid", value: `₦${record.totalFee.toLocaleString()}` },
        { label: "Available extension", value: `Up to ${extensionDays} days` },
    ];

    const handleConfirmExtension = async (
        extraDays: number,
        additionalFee: number,
    ) => {
        const dateRange = await onConfirmExtension(
            record,
            extraDays,
            additionalFee,
        );
        setExtensionReceipt({
            bookingCode: record.bookingCode,
            facilityName: record.facilityName,
            crates: record.crates,
            extraDays,
            additionalFee,
            previousCheckout: dateRange?.previousCheckout ?? storageEndsDisplay,
            newCheckout: dateRange?.newCheckout ?? storageEndsDisplay,
        });
        setView("extended");
    };

    const handleConfirmEarlyCheckout = async () => {
        await onRequestEarlyCheckout(record);
        setView("checkout_requested");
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
                    accessibilityLabel="Dismiss manage storage drawer"
                    accessibilityRole="button"
                    onPress={onClose}
                    style={StyleSheet.absoluteFill}
                />

                <View
                    style={[
                        styles.sheet,
                        { paddingBottom: Math.max(insets.bottom, 22) },
                    ]}
                >
                    {/* Top Eyebrow & Close Button */}
                    <View
                        style={[styles.topRow, !topEyebrow && styles.topRowRightOnly]}
                    >
                        {topEyebrow ? (
                            <Text style={styles.eyebrow}>{topEyebrow}</Text>
                        ) : null}

                        <Pressable
                            accessibilityLabel="Close storage drawer"
                            accessibilityRole="button"
                            hitSlop={8}
                            onPress={onClose}
                            style={({ pressed }) => [
                                styles.closeButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Ionicons name="close" size={18} color={Colors.onSurfaceVariant} />
                        </Pressable>
                    </View>

                    <ScrollView
                        bounces={false}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {view === "extend" ? (
                            <ExtendStorageDrawerStep
                                record={record}
                                onConfirmExtension={handleConfirmExtension}
                                onCancel={() => setView("manage")}
                            />
                        ) : null}

                        {view === "extended" && extensionReceipt ? (
                            <StorageExtendedDrawerStep
                                receipt={extensionReceipt}
                                onViewUpdatedStorage={() => setView("manage")}
                                onDone={onClose}
                            />
                        ) : null}

                        {view === "checkout_review" ? (
                            <RequestCheckoutDrawerStep
                                record={record}
                                onBack={() => setView("manage")}
                                onSubmitRequest={handleConfirmEarlyCheckout}
                            />
                        ) : null}

                        {view === "checkout_requested" ? (
                            <CheckoutRequestedDrawerStep onDone={onClose} />
                        ) : null}

                        {view === "manage" ? (
                            <>
                                {/* Title & Status Badge */}
                                <View style={styles.headerBlock}>
                                    <Text style={styles.title}>
                                        {record.crates} crates at {record.facilityName}
                                    </Text>

                                    <View style={styles.statusPill}>
                                        <Text style={styles.statusPillText}>
                                            {getStatusBadgeLabel(record.status)}
                                        </Text>
                                    </View>
                                </View>

                                {/* Booking Code Banner */}
                                <View style={styles.codeBanner}>
                                    <Ionicons
                                        name="snow-outline"
                                        size={22}
                                        color={Colors.onPrimary}
                                    />
                                    <View style={styles.codeTextBlock}>
                                        <Text selectable style={styles.bookingCode}>
                                            {record.bookingCode}
                                        </Text>
                                        <Text style={styles.bookingCodeHint}>
                                            Present this code to the attendant
                                        </Text>
                                    </View>
                                </View>

                                {/* Storage Details Card */}
                                <View style={styles.detailsCard}>
                                    {detailRows.map((row) => (
                                        <View key={row.label} style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>{row.label}</Text>
                                            <Text style={styles.detailValue}>{row.value}</Text>
                                        </View>
                                    ))}
                                </View>

                                {/* Extend Storage Primary Button */}
                                <Pressable
                                    accessibilityRole="button"
                                    disabled={extensionDays <= 0}
                                    onPress={() => setView("extend")}
                                    style={({ pressed }) => [
                                        styles.extendButton,
                                        extensionDays <= 0 && styles.extendButtonDisabled,
                                        pressed && styles.pressed,
                                    ]}
                                >
                                    <Text style={styles.extendButtonText}>Extend storage</Text>
                                </Pressable>

                                {/* Early Check-out Card (Locked vs. Available vs. Requested) */}
                                {isCheckedIn ? (
                                    <View style={styles.earlyAvailableCard}>
                                        <View style={styles.earlyHeaderRow}>
                                            <Ionicons
                                                name="checkmark"
                                                size={16}
                                                color={Colors.primary}
                                                style={styles.earlyIcon}
                                            />
                                            <View style={styles.earlyTextCol}>
                                                <Text style={styles.earlyTitle}>
                                                    {isCheckoutRequested
                                                        ? "Early check-out requested"
                                                        : "Early check-out available"}
                                                </Text>
                                                <Text style={styles.earlySubtitle}>
                                                    {isCheckoutRequested
                                                        ? "The facility has been notified and will prepare your produce."
                                                        : "Only you, the booking owner, can send this request."}
                                                </Text>
                                            </View>
                                        </View>

                                        <Pressable
                                            accessibilityRole="button"
                                            disabled={isCheckoutRequested}
                                            onPress={() => setView("checkout_review")}
                                            style={({ pressed }) => [
                                                isCheckoutRequested
                                                    ? styles.earlyActionDisabled
                                                    : styles.earlyActionEnabled,
                                                pressed && !isCheckoutRequested && styles.pressed,
                                            ]}
                                        >
                                            <Text
                                                style={
                                                    isCheckoutRequested
                                                        ? styles.earlyActionDisabledText
                                                        : styles.earlyActionEnabledText
                                                }
                                            >
                                                {isCheckoutRequested
                                                    ? "Check-out request sent"
                                                    : "Request early check-out"}
                                            </Text>
                                        </Pressable>
                                    </View>
                                ) : (
                                    <View style={styles.earlyLockedCard}>
                                        <View style={styles.earlyHeaderRow}>
                                            <Ionicons
                                                name="shield-checkmark"
                                                size={16}
                                                color="#7c5338"
                                                style={styles.earlyIcon}
                                            />
                                            <View style={styles.earlyTextCol}>
                                                <Text style={styles.earlyTitle}>
                                                    Early check-out locked
                                                </Text>
                                                <Text style={styles.earlySubtitle}>
                                                    Available after the facility checks in your produce.
                                                </Text>
                                            </View>
                                        </View>

                                        <View
                                            accessibilityState={{ disabled: true }}
                                            style={styles.earlyActionDisabled}
                                        >
                                            <Text style={styles.earlyActionDisabledText}>
                                                Request early check-out
                                            </Text>
                                        </View>
                                    </View>
                                )}

                                {/* Back to Dashboard Link */}
                                <Pressable
                                    accessibilityRole="button"
                                    hitSlop={8}
                                    onPress={onBackToDashboard}
                                    style={({ pressed }) => [
                                        styles.dashboardLink,
                                        pressed && styles.pressed,
                                    ]}
                                >
                                    <Text style={styles.dashboardLinkText}>
                                        Back to dashboard
                                    </Text>
                                </Pressable>
                            </>
                        ) : null}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

export default ManageStorageDrawer;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.52)",
        justifyContent: "flex-end",
    },
    sheet: {
        maxHeight: "90%",
        backgroundColor: Colors.surface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 18,
        gap: 10,
    },
    topRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    topRowRightOnly: {
        justifyContent: "flex-end",
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    closeButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.surfaceLow,
        alignItems: "center",
        justifyContent: "center",
    },
    scrollContent: {
        gap: 14,
        paddingBottom: 4,
    },
    headerBlock: {
        gap: 8,
    },
    title: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    statusPill: {
        alignSelf: "flex-start",
        backgroundColor: "#d1fae5",
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 999,
    },
    statusPillText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.primary,
    },
    codeBanner: {
        backgroundColor: Colors.primary,
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    codeTextBlock: {
        flex: 1,
        gap: 2,
    },
    bookingCode: {
        fontSize: 15,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onPrimary,
        letterSpacing: 0.3,
    },
    bookingCodeHint: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: "rgba(255, 255, 255, 0.88)",
    },
    detailsCard: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 14,
        padding: 16,
        gap: 12,
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    detailLabel: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    detailValue: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "right",
    },
    extendButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    extendButtonDisabled: {
        opacity: 0.45,
    },
    extendButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    earlyLockedCard: {
        backgroundColor: "#fdf8f4",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#f3e2d8",
        padding: 14,
        gap: 12,
    },
    earlyAvailableCard: {
        backgroundColor: "#f6f5fb",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#e8e6f3",
        padding: 14,
        gap: 12,
    },
    earlyHeaderRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
    },
    earlyIcon: {
        marginTop: 2,
    },
    earlyTextCol: {
        flex: 1,
        gap: 2,
    },
    earlyTitle: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    earlySubtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    earlyActionDisabled: {
        height: 44,
        borderRadius: 999,
        backgroundColor: "#e2e8f0",
        alignItems: "center",
        justifyContent: "center",
    },
    earlyActionDisabledText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#94a3b8",
    },
    earlyActionEnabled: {
        height: 44,
        borderRadius: 999,
        backgroundColor: "#d1fae5",
        alignItems: "center",
        justifyContent: "center",
    },
    earlyActionEnabledText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    dashboardLink: {
        alignSelf: "center",
        paddingVertical: 6,
        marginTop: 2,
    },
    dashboardLinkText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.85,
    },
});