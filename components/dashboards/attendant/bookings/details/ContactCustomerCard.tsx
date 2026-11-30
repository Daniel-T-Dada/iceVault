



import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

interface ContactCustomerCardProps {
    phoneNumber: string;
}

const ContactCustomerCard = ({ phoneNumber }: ContactCustomerCardProps) => {
    const handleCallPress = async () => {
        const sanitized = phoneNumber.replace(/\s+/g, "");
        const url = `tel:${sanitized}`;
        try {
            const supported = await Linking.canOpenURL(url);
            if (supported) {
                await Linking.openURL(url);
            }
        } catch (error) {
            console.warn("Unable to open phone dialer:", error);
        }
    };

    return (
        <View style={styles.card}>
            <View style={styles.headerBlock}>
                <Text style={styles.title}>Contact customer</Text>
                <Text style={styles.subtitle}>
                    Customer contact is visible to authorised staff only.
                </Text>
            </View>

            <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Call ${phoneNumber}`}
                onPress={handleCallPress}
                style={({ pressed }) => [
                    styles.callButton,
                    pressed && styles.pressed,
                ]}
            >
                <Ionicons name="call-outline" size={18} color={Colors.primary} />
                <Text style={styles.callButtonText}>Call {phoneNumber}</Text>
            </Pressable>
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
        gap: 16,
    },
    headerBlock: {
        gap: 6,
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
        borderColor: Colors.outlineVariant,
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
    pressed: {
        opacity: 0.8,
    },
});