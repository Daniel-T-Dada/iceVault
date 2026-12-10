


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

interface ContactCustomerCardProps {
    phoneNumber: string;
    isInStorage?: boolean;
    onPressEarlyCheckout?: () => void;
    onPressManageExtension?: () => void;
}

const ContactCustomerCard = ({
    phoneNumber,
    isInStorage = false,
    onPressEarlyCheckout,
    onPressManageExtension,
}: ContactCustomerCardProps) => {
    const handleCallCustomer = () => {
        const sanitized = phoneNumber.replace(/\s+/g, "");
        Linking.openURL(`tel:${sanitized}`);
    };

    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.title}>Contact customer</Text>
                {showPrimaryPhone ? (
                    <View style={styles.phoneMeta}>
                        <Text style={styles.subtitle}>Primary phone number</Text>
                        <Text style={styles.primaryPhone}>{phoneNumber}</Text>
                    </View>
                ) : null}
                <Text style={styles.subtitle}>
                    Customer contact is visible to authorised staff only.
                </Text>
            </View>

            <Pressable
                accessibilityRole="button"
                onPress={handleCallCustomer}
                style={({ pressed }) => [
                    styles.callButton,
                    pressed && styles.pressed,
                ]}
            >
                <Ionicons name="call-outline" size={18} color={Colors.primary} />
                <Text style={styles.callButtonText}>Call  {phoneNumber}</Text>
            </Pressable>

            {isInStorage ? (
                <>
                    <View style={styles.divider} />

                    <View style={styles.storageActionsRow}>
                        <Pressable
                            accessibilityRole="button"
                            hitSlop={6}
                            onPress={onPressEarlyCheckout}
                            style={({ pressed }) => [
                                styles.actionLink,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={styles.actionLinkText}>Request early check out</Text>
                        </Pressable>

                        <Pressable
                            accessibilityRole="button"
                            hitSlop={6}
                            onPress={onPressManageExtension}
                            style={({ pressed }) => [
                                styles.actionLink,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={[styles.actionLinkText, styles.actionLinkRight]}>
                                Manage storage extension
                            </Text>
                        </Pressable>
                    </View>
                </>
            ) : null}
        </View>
    );
};

export default ContactCustomerCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 14,
    },
    headerBlock: {
        gap: 4,
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    callButton: {
        height: 46,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    callButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.primary,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLow,
        marginTop: 2,
    },
    storageActionsRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    actionLink: {
        flexShrink: 1,
        paddingVertical: 2,
    },
    actionLinkText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.primary,
    },
    actionLinkRight: {
        textAlign: "right",
    },
    pressed: {
        opacity: 0.75,
    },
    phoneMeta: {
        gap: 4,
        marginTop: 4,
    },
    primaryPhone: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    actionsRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        paddingTop: 4,
    },
    actionLink: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.primary,
    },
});