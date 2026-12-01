


import {
    FARMER_PAYMENT_OPTIONS,
    ICE_VAULT_BANK_DETAILS,
} from "@/constants/farmer";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { FarmerBookingDraft, FarmerPaymentMethod } from "../types";

interface PaymentDrawerStepProps {
    draft: FarmerBookingDraft;
    onBackToReview: () => void;
    onConfirmPayment: (method: FarmerPaymentMethod) => void;
}

const getMethodIcon = (
    method: FarmerPaymentMethod,
): ComponentProps<typeof Ionicons>["name"] => {
    switch (method) {
        case "card":
            return "shield-checkmark";
        case "cash":
        case "bank_transfer":
        default:
            return "receipt-outline";
    }
};

const PaymentDrawerStep = ({
    draft,
    onBackToReview,
    onConfirmPayment,
}: PaymentDrawerStepProps) => {
    const [selectedMethod, setSelectedMethod] = useState<FarmerPaymentMethod>(
        draft.paymentMethod ?? "bank_transfer",
    );

    const formattedTotal = `₦${draft.estimatedTotal.toLocaleString()}`;

    return (
        <View style={styles.container}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>PAYMENT</Text>
                <Text style={styles.title}>Choose how to pay</Text>
                <Text style={styles.subtitle}>Your total is {formattedTotal}.</Text>
            </View>

            {/* Payment Method Cards */}
            <View style={styles.methodsList}>
                {FARMER_PAYMENT_OPTIONS.map((option) => {
                    const isSelected = option.value === selectedMethod;

                    return (
                        <Pressable
                            key={option.value}
                            accessibilityRole="radio"
                            accessibilityState={{ selected: isSelected }}
                            onPress={() => setSelectedMethod(option.value)}
                            style={({ pressed }) => [
                                styles.methodCard,
                                isSelected
                                    ? styles.methodCardActive
                                    : styles.methodCardInactive,
                                pressed && styles.pressed,
                            ]}
                        >
                            <View
                                style={[
                                    styles.iconBox,
                                    isSelected ? styles.iconBoxActive : styles.iconBoxInactive,
                                ]}
                            >
                                <Ionicons
                                    name={getMethodIcon(option.value)}
                                    size={18}
                                    color={Colors.primary}
                                />
                            </View>

                            <View style={styles.methodTextBlock}>
                                <Text style={styles.methodTitle}>{option.title}</Text>
                                <Text style={styles.methodSubtitle}>{option.subtitle}</Text>
                            </View>
                        </Pressable>
                    );
                })}
            </View>

            {/* Payment Instructions Box */}
            {selectedMethod === "bank_transfer" ? (
                <View style={styles.infoCard}>
                    <Text style={styles.infoTitle}>
                        {ICE_VAULT_BANK_DETAILS.accountName}
                    </Text>
                    <Text style={styles.infoBody}>
                        {ICE_VAULT_BANK_DETAILS.accountNumber} ·{" "}
                        {ICE_VAULT_BANK_DETAILS.bankName}
                    </Text>
                    <Text style={styles.infoBody}>
                        {ICE_VAULT_BANK_DETAILS.referenceNote}
                    </Text>
                </View>
            ) : null}

            {selectedMethod === "cash" ? (
                <View style={styles.infoCard}>
                    <Text style={styles.infoTitle}>Pay on drop-off</Text>
                    <Text style={styles.infoBody}>
                        Present your booking code to the hub attendant when delivering your
                        crates.
                    </Text>
                </View>
            ) : null}

            {selectedMethod === "card" ? (
                <View style={styles.infoCard}>
                    <Text style={styles.infoTitle}>Test card gateway</Text>
                    <Text style={styles.infoBody}>
                        Instant simulated card authorization for capstone testing.
                    </Text>
                </View>
            ) : null}

            {/* Bottom Actions */}
            <View style={styles.actionsBlock}>
                <Pressable
                    accessibilityRole="button"
                    onPress={onBackToReview}
                    style={({ pressed }) => [
                        styles.backButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.backButtonText}>Back</Text>
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => onConfirmPayment(selectedMethod)}
                    style={({ pressed }) => [
                        styles.payButton,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.payButtonText}>Pay {formattedTotal}</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default PaymentDrawerStep;

const styles = StyleSheet.create({
    container: {
        gap: 14,
    },
    headerBlock: {
        gap: 4,
    },
    eyebrow: {
        fontSize: 10,
        lineHeight: 14,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 19,
        lineHeight: 25,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    methodsList: {
        gap: 10,
    },
    methodCard: {
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 13,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    methodCardActive: {
        backgroundColor: "#f0fdf4",
        borderWidth: 1.5,
        borderColor: Colors.primary,
    },
    methodCardInactive: {
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.borderLight,
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    iconBoxActive: {
        backgroundColor: "#dcfce7",
    },
    iconBoxInactive: {
        backgroundColor: Colors.surfaceLow,
    },
    methodTextBlock: {
        flex: 1,
        gap: 2,
    },
    methodTitle: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    methodSubtitle: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
    infoCard: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        gap: 3,
    },
    infoTitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    infoBody: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    actionsBlock: {
        gap: 10,
        marginTop: 2,
    },
    backButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: "#dcfce7",
        alignItems: "center",
        justifyContent: "center",
    },
    backButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    payButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    payButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});