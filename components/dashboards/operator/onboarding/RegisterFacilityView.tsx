

import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import type { RegisterFacilityInput } from "../types";
import BeforeYouSubmitCard from "./BeforeYouSubmitCard";
import FacilityPhotoPickerBox from "./FacilityPhotoPickerBox";

interface RegisterFacilityViewProps {
    onSubmit: (payload: RegisterFacilityInput) => Promise<void> | void;
    onCancel: () => void;
}

const formatPriceInput = (raw: string): string => {
    const digits = raw.replace(/[^\d]/g, "");
    if (!digits) return "";
    return Number(digits).toLocaleString();
};

const RegisterFacilityView = ({
    onSubmit,
    onCancel,
}: RegisterFacilityViewProps) => {
    const [facilityName, setFacilityName] = useState("");
    const [location, setLocation] = useState("");
    const [capacityTons, setCapacityTons] = useState("");
    const [weeklyPrice, setWeeklyPrice] = useState("");
    const [description, setDescription] = useState("");
    const [photoUris, setPhotoUris] = useState<string[]>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleReset = () => {
        setFacilityName("");
        setLocation("");
        setCapacityTons("");
        setWeeklyPrice("");
        setDescription("");
        setPhotoUris([]);
        setErrorMessage(null);
        onCancel();
    };

    const handleSubmitForm = async () => {
        const trimmedName = facilityName.trim();
        const trimmedLocation = location.trim();
        const parsedCapacity = Number(capacityTons.replace(/[^\d.]/g, ""));
        const parsedPrice = Number(weeklyPrice.replace(/[^\d]/g, ""));

        if (!trimmedName) {
            setErrorMessage("Please enter your facility name.");
            return;
        }

        if (!trimmedLocation) {
            setErrorMessage("Please enter the facility location.");
            return;
        }

        if (!Number.isFinite(parsedCapacity) || parsedCapacity <= 0) {
            setErrorMessage("Please enter a valid capacity in metric tons.");
            return;
        }

        if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
            setErrorMessage("Please enter a valid weekly storage rate in Naira.");
            return;
        }

        setErrorMessage(null);
        setIsSubmitting(true);

        try {
            await onSubmit({
                name: trimmedName,
                location: trimmedLocation,
                totalCapacityTons: parsedCapacity,
                weeklyPriceNaira: parsedPrice,
                description: description.trim() || undefined,
                photoUris,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.flex}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Onboarding Header */}
                <View style={styles.pageHeader}>
                    <Text style={styles.eyebrow}>FACILITY ONBOARDING</Text>
                    <Text style={styles.title}>Register facility</Text>
                    <Text style={styles.subtitle}>
                        Add your cold room facility to the platform. Clear details help
                        farmers find the right storage.
                    </Text>
                </View>

                {/* Main Form Card */}
                <View style={styles.formCard}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>Facility details</Text>
                        <Text style={styles.cardSubtitle}>
                            Use the facility&apos;s public name and physical location.
                        </Text>
                    </View>

                    {errorMessage ? (
                        <View style={styles.errorBanner}>
                            <Ionicons name="alert-circle" size={16} color="#b91c1c" />
                            <Text style={styles.errorText}>{errorMessage}</Text>
                        </View>
                    ) : null}

                    {/* Facility Name */}
                    <View style={styles.fieldBox}>
                        <Text style={styles.fieldLabel}>Facility name *</Text>
                        <TextInput
                            value={facilityName}
                            onChangeText={setFacilityName}
                            placeholder="e.g. Riverside Cold Storage"
                            placeholderTextColor={Colors.outline}
                            style={styles.textInput}
                        />
                    </View>

                    {/* Location */}
                    <View style={styles.fieldBox}>
                        <Text style={styles.fieldLabel}>Location *</Text>
                        <TextInput
                            value={location}
                            onChangeText={setLocation}
                            placeholder="e.g. Port Harcourt, Rivers State"
                            placeholderTextColor={Colors.outline}
                            style={styles.textInput}
                        />
                    </View>

                    {/* Total Capacity */}
                    <View style={styles.fieldWithCaption}>
                        <View style={styles.fieldBox}>
                            <Text style={styles.fieldLabel}>Total capacity (tons) *</Text>
                            <TextInput
                                value={capacityTons}
                                onChangeText={setCapacityTons}
                                placeholder="e.g. 100"
                                placeholderTextColor={Colors.outline}
                                keyboardType="numeric"
                                style={styles.textInput}
                            />
                        </View>
                        <Text style={styles.helperCaption}>
                            Maximum storage capacity in metric tons.
                        </Text>
                    </View>

                    {/* Storage Price */}
                    <View style={styles.fieldWithCaption}>
                        <View style={styles.fieldBox}>
                            <Text style={styles.fieldLabel}>Storage price (₦ / week) *</Text>
                            <TextInput
                                value={weeklyPrice}
                                onChangeText={(text) => setWeeklyPrice(formatPriceInput(text))}
                                placeholder="e.g. 15,000"
                                placeholderTextColor={Colors.outline}
                                keyboardType="number-pad"
                                style={styles.textInput}
                            />
                        </View>
                        <Text style={styles.helperCaption}>
                            Enter the weekly storage rate in NGN.
                        </Text>
                    </View>

                    {/* Description */}
                    <View style={[styles.fieldBox, styles.textAreaBox]}>
                        <Text style={styles.fieldLabel}>Description (optional)</Text>
                        <TextInput
                            value={description}
                            onChangeText={setDescription}
                            placeholder="Describe access, storage conditions and any handling requirements."
                            placeholderTextColor={Colors.outline}
                            multiline
                            textAlignVertical="top"
                            style={[styles.textInput, styles.textAreaInput]}
                        />
                    </View>

                    {/* Add Facility Photos */}
                    <FacilityPhotoPickerBox
                        photoUris={photoUris}
                        onChangePhotos={setPhotoUris}
                        onError={setErrorMessage}
                    />

                    {/* Submit & Cancel Buttons */}
                    <View style={styles.actionsRow}>
                        <Pressable
                            accessibilityRole="button"
                            disabled={isSubmitting}
                            onPress={handleSubmitForm}
                            style={({ pressed }) => [
                                styles.submitButton,
                                isSubmitting && styles.disabled,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Ionicons
                                name="arrow-forward"
                                size={16}
                                color={Colors.onPrimary}
                            />
                            <Text style={styles.submitButtonText}>
                                {isSubmitting ? "Submitting..." : "Submit for verification"}
                            </Text>
                        </Pressable>

                        <Pressable
                            accessibilityRole="button"
                            disabled={isSubmitting}
                            onPress={handleReset}
                            style={({ pressed }) => [
                                styles.cancelButton,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </Pressable>
                    </View>
                </View>

                {/* Bottom Checklist Card */}
                <BeforeYouSubmitCard />
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default RegisterFacilityView;

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 16,
    },
    pageHeader: {
        gap: 6,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 24,
        lineHeight: 30,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
    },
    formCard: {
        backgroundColor: Colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        padding: 18,
        gap: 14,
    },
    cardHeader: {
        gap: 4,
    },
    cardTitle: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    cardSubtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
    },
    errorBanner: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        backgroundColor: "#fef2f2",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    errorText: {
        flex: 1,
        fontSize: 12,
        fontWeight: "500",
        color: "#b91c1c",
    },
    fieldWithCaption: {
        gap: 6,
    },
    fieldBox: {
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 14,
        paddingVertical: 11,
        gap: 4,
    },
    textAreaBox: {
        minHeight: 96,
    },
    fieldLabel: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    textInput: {
        fontSize: 13,
        lineHeight: 18,
        color: Colors.onSurface,
        paddingVertical: 0,
    },
    textAreaInput: {
        minHeight: 54,
    },
    helperCaption: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.outline,
    },
    actionsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginTop: 4,
    },
    submitButton: {
        flex: 1,
        height: 46,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        paddingHorizontal: 14,
    },
    submitButtonText: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    cancelButton: {
        height: 46,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 18,
    },
    cancelButtonText: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    disabled: {
        opacity: 0.5,
    },
    pressed: {
        opacity: 0.85,
    },
});