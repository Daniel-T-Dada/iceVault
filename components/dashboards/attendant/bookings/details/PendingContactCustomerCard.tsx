


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

interface PendingContactCustomerCardProps {
    phoneNumber: string;
    showStorageActions?: boolean;
    onPressEarlyCheckout?: () => void;
    onPressManageExtension?: () => void;
}

const PendingContactCustomerCard = ({
    phoneNumber,
    showStorageActions = true,
    onPressEarlyCheckout,
    onPressManageExtension,
}: PendingContactCustomerCardProps) => {
    const handleCallCustomer = () => {
        const sanitized = phoneNumber.replace(/\s+/g, "");
        Linking.openURL(`tel:${sanitized}`);
    };

    return (
        <View
            style={[styles.card, !showStorageActions && styles.cardPaddedBottom]}
        >
            <Text style={styles.title}>Contact customer</Text>

            <View style={styles.phoneBlock}>
                <Text style={styles.phoneLabel}>Primary phone number</Text>
                <Text selectable style={styles.phoneNumber}>
                    {phoneNumber}
                </Text>
            </View>

            <Text style={styles.caption}>
                Customer contact is visible to authorised staff only.
            </Text>

            <Pressable
                accessibilityRole="button"
                onPress={handleCallCustomer}
                style={({ pressed }) => [
                    styles.callButton,
                    pressed && styles.pressed,
                ]}
            >
                <Ionicons name="call-outline" size={18} color={Colors.primary} />
                <Text style={styles.callButtonText}>Call customer</Text>
            </Pressable>

            <Text style={styles.caption}>Continue with the action above.</Text>

            {showStorageActions ? (
                <View style={styles.linksContainer}>
                    <Pressable
                        accessibilityRole="button"
                        onPress={onPressEarlyCheckout}
                        style={({ pressed }) => [
                            styles.linkRow,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Text style={styles.linkText}>Request early check out</Text>
                    </Pressable>

                    <Pressable
                        accessibilityRole="button"
                        onPress={onPressManageExtension}
                        style={({ pressed }) => [
                            styles.linkRow,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Text style={styles.linkText}>Manage storage extension</Text>
                    </Pressable>
                </View>
            ) : null}
        </View>
    );
};

export default PendingContactCustomerCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingTop: 18,
        overflow: "hidden",
    },
    cardPaddedBottom: {
        paddingBottom: 18,
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
        paddingHorizontal: 18,
    },
    phoneBlock: {
        gap: 4,
        paddingHorizontal: 18,
        marginTop: 14,
    },
    phoneLabel: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    phoneNumber: {
        fontSize: 17,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    caption: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
        paddingHorizontal: 18,
        marginTop: 12,
    },
    callButton: {
        height: 46,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginHorizontal: 18,
        marginTop: 14,
    },
    callButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.primary,
    },
    linksContainer: {
        marginTop: 16,
    },
    linkRow: {
        borderTopWidth: 1,
        borderTopColor: Colors.surfaceLow,
        paddingVertical: 15,
        paddingHorizontal: 18,
        alignItems: "center",
        justifyContent: "center",
    },
    linkText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
        textAlign: "center",
    },
    pressed: {
        opacity: 0.75,
    },
});