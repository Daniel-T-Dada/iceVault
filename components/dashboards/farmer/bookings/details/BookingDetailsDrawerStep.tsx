


import FilterPickerModal from "@/components/dashboards/attendant/bookings/FilterPickerModal";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import type {
    ColdRoomFacility,
    FarmerBookingDraft,
    FarmerSearchFilters,
} from "../types";

interface BookingDetailsDrawerStepProps {
    room: ColdRoomFacility;
    initialFilters: FarmerSearchFilters;
    existingDraft: FarmerBookingDraft | null;
    onProceedToReview: (draft: FarmerBookingDraft) => void;
}

const parseUsDate = (raw: string): Date | null => {
    const parts = raw.trim().split("/");
    if (parts.length !== 3) return null;
    const month = Number(parts[0]);
    const day = Number(parts[1]);
    const year = Number(parts[2]);

    if (
        !Number.isInteger(month) ||
        !Number.isInteger(day) ||
        !Number.isInteger(year) ||
        year < 2000 ||
        month < 1 ||
        month > 12 ||
        day < 1 ||
        day > 31
    ) {
        return null;
    }

    const parsed = new Date(year, month - 1, day);
    if (
        parsed.getFullYear() !== year ||
        parsed.getMonth() !== month - 1 ||
        parsed.getDate() !== day
    ) {
        return null;
    }

    return parsed;
};

const calculateDaysBetween = (checkIn: string, checkOut: string): number => {
    const start = parseUsDate(checkIn);
    const end = parseUsDate(checkOut);
    if (!start || !end) return 1;

    const diffMs = end.getTime() - start.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
};

const BookingDetailsDrawerStep = ({
    room,
    initialFilters,
    existingDraft,
    onProceedToReview,
}: BookingDetailsDrawerStepProps) => {
    const defaultProduce = useMemo(() => {
        if (
            existingDraft &&
            existingDraft.coldRoomId === room.id &&
            room.produceTypes.includes(existingDraft.produceType)
        ) {
            return existingDraft.produceType;
        }

        const matchedFromSearch = room.produceTypes.find(
            (item) =>
                item.toLowerCase() === initialFilters.produceType.toLowerCase(),
        );
        return matchedFromSearch ?? room.produceTypes[0] ?? "Tomatoes";
    }, [existingDraft, initialFilters.produceType, room]);

    const [produceType, setProduceType] = useState(defaultProduce);
    const [crates, setCrates] = useState<number>(() => {
        const base =
            existingDraft && existingDraft.coldRoomId === room.id
                ? existingDraft.crates
                : Math.max(initialFilters.crates, 1);
        return Math.min(base, room.availableCrates);
    });
    const [checkInDate, setCheckInDate] = useState(
        existingDraft?.coldRoomId === room.id
            ? existingDraft.checkInDate
            : initialFilters.checkInDate,
    );
    const [checkOutDate, setCheckOutDate] = useState(
        existingDraft?.coldRoomId === room.id
            ? existingDraft.checkOutDate
            : initialFilters.checkOutDate,
    );
    const [isProducePickerOpen, setIsProducePickerOpen] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const produceOptions = useMemo(
        () =>
            room.produceTypes.map((item) => ({
                label: item,
                value: item,
            })),
        [room.produceTypes],
    );

    const rawDays = calculateDaysBetween(checkInDate, checkOutDate);
    const effectiveDays = Math.max(rawDays, 1);
    const estimatedTotal = crates * effectiveDays * room.pricePerCratePerDay;

    const handleDecrementCrates = () => {
        setCrates((prev) => Math.max(1, prev - 1));
        if (errorMessage) setErrorMessage(null);
    };

    const handleIncrementCrates = () => {
        setCrates((prev) => Math.min(room.availableCrates, prev + 1));
        if (errorMessage) setErrorMessage(null);
    };

    const handleReviewBooking = () => {
        if (crates < 1 || crates > room.availableCrates) {
            setErrorMessage(
                `Please select between 1 and ${room.availableCrates} crates.`,
            );
            return;
        }

        const start = parseUsDate(checkInDate);
        const end = parseUsDate(checkOutDate);

        if (!start || !end) {
            setErrorMessage("Enter valid check-in and check-out dates (MM/DD/YYYY).");
            return;
        }

        if (rawDays < 1) {
            setErrorMessage("Check-out date must be at least 1 day after check-in.");
            return;
        }

        setErrorMessage(null);
        onProceedToReview({
            coldRoomId: room.id,
            produceType,
            crates,
            checkInDate: checkInDate.trim(),
            checkOutDate: checkOutDate.trim(),
            durationDays: rawDays,
            estimatedTotal: crates * rawDays * room.pricePerCratePerDay,
        });
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerBlock}>
                <Text style={styles.eyebrow}>BOOKING DETAILS</Text>
                <Text style={styles.title}>Reserve space at {room.name}</Text>
                <Text style={styles.subtitle}>
                    Choose what you are storing and how long you need the space.
                </Text>
            </View>

            {/* Produce type */}
            <View style={styles.fieldGroup}>
                <Text style={styles.label}>Produce type</Text>
                <Pressable
                    accessibilityRole="button"
                    onPress={() => setIsProducePickerOpen(true)}
                    style={({ pressed }) => [
                        styles.inputBox,
                        styles.selectRow,
                        pressed && styles.pressed,
                    ]}
                >
                    <Text style={styles.inputText}>{produceType}</Text>
                    <Ionicons name="chevron-down" size={18} color={Colors.outline} />
                </Pressable>
            </View>

            {/* Number of crates */}
            <View style={styles.fieldGroup}>
                <Text style={styles.label}>Number of crates</Text>
                <View style={[styles.inputBox, styles.stepperRow]}>
                    <Pressable
                        accessibilityLabel="Decrease crates"
                        accessibilityRole="button"
                        disabled={crates <= 1}
                        hitSlop={10}
                        onPress={handleDecrementCrates}
                        style={({ pressed }) => [
                            styles.stepperBtn,
                            crates <= 1 && styles.stepperDisabled,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons name="remove" size={18} color={Colors.primary} />
                    </Pressable>

                    <Text style={styles.stepperValue}>{crates}</Text>

                    <Pressable
                        accessibilityLabel="Increase crates"
                        accessibilityRole="button"
                        disabled={crates >= room.availableCrates}
                        hitSlop={10}
                        onPress={handleIncrementCrates}
                        style={({ pressed }) => [
                            styles.stepperBtn,
                            crates >= room.availableCrates && styles.stepperDisabled,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Ionicons name="add" size={18} color={Colors.primary} />
                    </Pressable>
                </View>
            </View>

            {/* Check-in */}
            <View style={styles.fieldGroup}>
                <Text style={styles.label}>Check-in</Text>
                <View style={[styles.inputBox, styles.dateRow]}>
                    <TextInput
                        value={checkInDate}
                        onChangeText={(val) => {
                            setCheckInDate(val);
                            if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="MM/DD/YYYY"
                        placeholderTextColor={Colors.gray}
                        keyboardType="numbers-and-punctuation"
                        style={styles.dateInput}
                    />
                    <Ionicons
                        name="calendar-outline"
                        size={18}
                        color={Colors.onSurfaceVariant}
                    />
                </View>
            </View>

            {/* Check-out */}
            <View style={styles.fieldGroup}>
                <Text style={styles.label}>Check-out</Text>
                <View style={[styles.inputBox, styles.dateRow]}>
                    <TextInput
                        value={checkOutDate}
                        onChangeText={(val) => {
                            setCheckOutDate(val);
                            if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="MM/DD/YYYY"
                        placeholderTextColor={Colors.gray}
                        keyboardType="numbers-and-punctuation"
                        style={styles.dateInput}
                    />
                    <Ionicons
                        name="calendar-outline"
                        size={18}
                        color={Colors.onSurfaceVariant}
                    />
                </View>
            </View>

            {/* Availability Confirmation Banner */}
            <View style={styles.availabilityBanner}>
                <Ionicons name="checkmark" size={16} color={Colors.primary} />
                <Text style={styles.availabilityText}>
                    <Text style={styles.availabilityBold}>
                        {room.availableCrates} crates available
                    </Text>
                    {"\n"}for your selected dates
                </Text>
            </View>

            {/* Estimated Total */}
            <View style={styles.totalCard}>
                <Text style={styles.totalLabel}>Estimated total</Text>
                <Text style={styles.totalAmount}>
                    ₦{estimatedTotal.toLocaleString()}
                </Text>
            </View>

            {errorMessage ? (
                <Text style={styles.errorText}>{errorMessage}</Text>
            ) : null}

            {/* Review Booking CTA */}
            <Pressable
                accessibilityRole="button"
                onPress={handleReviewBooking}
                style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && styles.pressed,
                ]}
            >
                <Text style={styles.primaryButtonText}>Review booking</Text>
            </Pressable>

            <FilterPickerModal
                visible={isProducePickerOpen}
                title="Select Produce Type"
                options={produceOptions}
                selectedValue={produceType}
                onSelect={(val) => setProduceType(val)}
                onClose={() => setIsProducePickerOpen(false)}
            />
        </View>
    );
};

export default BookingDetailsDrawerStep;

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
    fieldGroup: {
        gap: 6,
    },
    label: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    inputBox: {
        height: 46,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 14,
    },
    selectRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    inputText: {
        fontSize: 14,
        fontWeight: "500",
        color: Colors.onSurface,
    },
    stepperRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    stepperBtn: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    stepperDisabled: {
        opacity: 0.35,
    },
    stepperValue: {
        fontSize: 15,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    dateRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    dateInput: {
        flex: 1,
        fontSize: 14,
        fontWeight: "500",
        color: Colors.onSurface,
        padding: 0,
    },
    availabilityBanner: {
        backgroundColor: Colors.surfaceLow,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    availabilityText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 17,
        color: Colors.primary,
    },
    availabilityBold: {
        fontWeight: "700",
        color: Colors.primary,
    },
    totalCard: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        paddingHorizontal: 14,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    totalLabel: {
        fontSize: 13,
        fontWeight: "500",
        color: Colors.outline,
    },
    totalAmount: {
        fontSize: 20,
        fontWeight: "700",
        color: Colors.primary,
    },
    errorText: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "500",
        color: "#dc2626",
    },
    primaryButton: {
        height: 48,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 2,
    },
    primaryButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: Colors.onPrimary,
    },
    pressed: {
        opacity: 0.85,
    },
});