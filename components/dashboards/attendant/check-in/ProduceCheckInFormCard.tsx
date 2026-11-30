


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { CheckInDetailsFormState } from "./types";

interface ProduceCheckInFormCardProps {
    form: CheckInDetailsFormState;
    onChangeField: <K extends keyof CheckInDetailsFormState>(
        key: K,
        value: CheckInDetailsFormState[K],
    ) => void;
    onPressProduceType: () => void;
    onPressUnit: () => void;
    errorMessage?: string | null;
}

const FieldLabel = ({ label }: { label: string }) => (
    <Text style={styles.label}>
        {label} <Text style={styles.required}>*</Text>
    </Text>
);

const ProduceCheckInFormCard = ({
    form,
    onChangeField,
    onPressProduceType,
    onPressUnit,
    errorMessage,
}: ProduceCheckInFormCardProps) => {
    const handleDecrement = () => {
        onChangeField("actualReceived", Math.max(0, form.actualReceived - 1));
    };

    const handleIncrement = () => {
        onChangeField("actualReceived", form.actualReceived + 1);
    };

    const handleDirectQuantityChange = (raw: string) => {
        const digitsOnly = raw.replace(/[^0-9]/g, "");
        onChangeField("actualReceived", digitsOnly ? parseInt(digitsOnly, 10) : 0);
    };

    const unitSuffix = form.unit.toLowerCase();

    return (
        <View style={styles.card}>
            <Text style={styles.sectionTitle}>Produce check-in details</Text>

            {/* Customer name */}
            <View style={styles.fieldGroup}>
                <FieldLabel label="Customer name" />
                <View style={styles.readOnlyBox}>
                    <Text style={styles.readOnlyText}>{form.customerName}</Text>
                </View>
            </View>

            {/* Produce type */}
            <View style={styles.fieldGroup}>
                <FieldLabel label="Produce type" />
                <Pressable
                    accessibilityRole="button"
                    onPress={onPressProduceType}
                    style={({ pressed }) => [
                        styles.selectBox,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.selectText}>{form.produceType}</Text>
                    <Ionicons name="chevron-down" size={18} color={Colors.outline} />
                </Pressable>
            </View>

            {/* Reserved & Actual received */}
            <View style={styles.twoColRow}>
                <View style={styles.halfCol}>
                    <FieldLabel label="Reserved" />
                    <View style={styles.readOnlyBox}>
                        <Text style={styles.reservedText}>
                            <Text style={styles.reservedBold}>{form.reservedQuantity}</Text>{" "}
                            {unitSuffix}
                        </Text>
                    </View>
                    <Text style={styles.helperCaption}>From booking</Text>
                </View>

                <View style={styles.halfCol}>
                    <FieldLabel label="Actual received" />
                    <View style={styles.stepperBox}>
                        <Pressable
                            accessibilityLabel="Decrease received quantity"
                            accessibilityRole="button"
                            onPress={handleDecrement}
                            style={({ pressed }) => [
                                styles.stepperBtn,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Ionicons name="remove" size={18} color={Colors.primary} />
                        </Pressable>

                        <TextInput
                            value={String(form.actualReceived)}
                            onChangeText={handleDirectQuantityChange}
                            keyboardType="number-pad"
                            textAlign="center"
                            selectTextOnFocus
                            style={styles.stepperInput}
                        />

                        <Pressable
                            accessibilityLabel="Increase received quantity"
                            accessibilityRole="button"
                            onPress={handleIncrement}
                            style={({ pressed }) => [
                                styles.stepperBtn,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Ionicons name="add" size={18} color={Colors.primary} />
                        </Pressable>
                    </View>
                    <Text style={styles.helperCaption}>At receiving</Text>
                </View>
            </View>

            {/* Unit & Attendant */}
            <View style={styles.twoColRow}>
                <View style={styles.halfCol}>
                    <FieldLabel label="Unit" />
                    <Pressable
                        accessibilityRole="button"
                        onPress={onPressUnit}
                        style={({ pressed }) => [
                            styles.selectBox,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Text style={styles.selectText}>{form.unit}</Text>
                        <Ionicons name="chevron-down" size={18} color={Colors.outline} />
                    </Pressable>
                </View>

                <View style={styles.halfCol}>
                    <FieldLabel label="Attendant" />
                    <View style={styles.selectBox}>
                        <Text style={styles.selectText} numberOfLines={1}>
                            {form.attendantName}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Check-in date & time */}
            <View style={styles.fieldGroup}>
                <FieldLabel label="Check-in date & time" />
                <View style={styles.dateInputBox}>
                    <TextInput
                        value={form.checkInDateTime}
                        onChangeText={(val) => onChangeField("checkInDateTime", val)}
                        placeholder="MM/DD/YYYY, HH:MM AM"
                        placeholderTextColor={Colors.gray}
                        style={styles.dateInput}
                    />
                    <Ionicons name="calendar-outline" size={18} color={Colors.outline} />
                </View>
            </View>

            {/* Additional notes */}
            <View style={styles.fieldGroup}>
                <FieldLabel label="Additional notes" />
                <TextInput
                    value={form.additionalNotes}
                    onChangeText={(val) => onChangeField("additionalNotes", val)}
                    placeholder="Add delivery or receiving notes"
                    placeholderTextColor={Colors.gray}
                    multiline
                    textAlignVertical="top"
                    style={styles.textArea}
                />
            </View>

            {errorMessage ? (
                <View style={styles.errorBanner}>
                    <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
            ) : null}
        </View>
    );
};

export default ProduceCheckInFormCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 16,
        gap: 16,
    },
    sectionTitle: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    fieldGroup: {
        gap: 6,
    },
    label: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    required: {
        color: "#dc2626",
    },
    readOnlyBox: {
        height: 44,
        borderRadius: 10,
        backgroundColor: Colors.surfaceLow,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 14,
        justifyContent: "center",
    },
    readOnlyText: {
        fontSize: 14,
        fontWeight: "500",
        color: Colors.outline,
    },
    selectBox: {
        height: 44,
        borderRadius: 10,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    selectText: {
        fontSize: 14,
        fontWeight: "500",
        color: Colors.onSurface,
    },
    twoColRow: {
        flexDirection: "row",
        gap: 12,
    },
    halfCol: {
        flex: 1,
        gap: 6,
    },
    reservedText: {
        fontSize: 14,
        color: Colors.outline,
    },
    reservedBold: {
        fontWeight: "700",
        color: Colors.onSurface,
    },
    stepperBox: {
        height: 44,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: Colors.primary,
        backgroundColor: Colors.surface,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
    },
    stepperBtn: {
        width: 40,
        height: "100%",
        backgroundColor: "#f0fdf4",
        alignItems: "center",
        justifyContent: "center",
    },
    stepperInput: {
        flex: 1,
        fontSize: 15,
        fontWeight: "700",
        color: Colors.onSurface,
        paddingHorizontal: 4,
    },
    helperCaption: {
        fontSize: 11,
        lineHeight: 15,
        color: Colors.outline,
    },
    dateInputBox: {
        height: 44,
        borderRadius: 10,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    dateInput: {
        flex: 1,
        fontSize: 14,
        color: Colors.onSurface,
    },
    textArea: {
        minHeight: 82,
        borderRadius: 10,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 14,
        color: Colors.onSurface,
    },
    errorBanner: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 10,
        backgroundColor: "#fef2f2",
        borderWidth: 1,
        borderColor: "#fecaca",
    },
    errorText: {
        fontSize: 12,
        fontWeight: "500",
        color: "#dc2626",
    },
    pressed: {
        opacity: 0.8,
    },
});