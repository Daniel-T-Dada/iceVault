


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface LookupSearchCardProps {
    value: string;
    onChangeText: (text: string) => void;
    onSubmitEditing?: () => void;
    errorMessage?: string | null;
}

const LookupSearchCard = ({
    value,
    onChangeText,
    onSubmitEditing,
    errorMessage,
}: LookupSearchCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.inputSection}>
                <Text style={styles.fieldLabel}>Booking code, name or phone</Text>

                <View
                    style={[
                        styles.inputWrapper,
                        errorMessage ? styles.inputWrapperError : null,
                    ]}
                >
                    <Ionicons name="search-outline" size={20} color={Colors.gray} />
                    <TextInput
                        value={value}
                        onChangeText={onChangeText}
                        onSubmitEditing={onSubmitEditing}
                        placeholder="e.g. IV-24083"
                        placeholderTextColor={Colors.gray}
                        autoCapitalize="characters"
                        autoCorrect={false}
                        returnKeyType="search"
                        style={styles.input}
                    />
                    {value.length > 0 ? (
                        <Pressable
                            accessibilityLabel="Clear lookup query"
                            accessibilityRole="button"
                            hitSlop={8}
                            onPress={() => onChangeText("")}
                        >
                            <Ionicons name="close-circle" size={18} color={Colors.gray} />
                        </Pressable>
                    ) : null}
                </View>

                {errorMessage ? (
                    <Text style={styles.errorText}>{errorMessage}</Text>
                ) : null}
            </View>

            <View style={styles.helperSection}>
                <Text style={styles.helperTitle}>Can&apos;t find the code?</Text>
                <Text style={styles.helperBody}>
                    You can also search with the customer&apos;s name or phone number.
                </Text>
            </View>
        </View>
    );
};

export default LookupSearchCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 20,
    },
    inputSection: {
        gap: 10,
    },
    fieldLabel: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    inputWrapper: {
        height: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        gap: 10,
    },
    inputWrapperError: {
        borderColor: "#dc2626",
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: Colors.onSurface,
    },
    errorText: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "500",
        color: "#dc2626",
    },
    helperSection: {
        gap: 4,
    },
    helperTitle: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    helperBody: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
    },
});