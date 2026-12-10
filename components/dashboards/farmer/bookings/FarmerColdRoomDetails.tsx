


import { FARMER_COLD_ROOMS } from "@/constants/farmer";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useFarmer } from "@/contexts/FarmerContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ColdRoomHeroCard from "./details/ColdRoomHeroCard";
import ReserveSpaceCard from "./details/ReserveSpaceCard";
import ReserveSpaceDrawer from "./details/ReserveSpaceDrawer";
import StorageInfoCard from "./details/StorageInfoCard";
import WeeklyAvailabilityCard from "./details/WeeklyAvailabilityCard";
import FarmerHeader from "./FarmerHeader";

interface FarmerColdRoomDetailsProps {
    coldRoomId?: string;
}

const FarmerColdRoomDetails = ({
    coldRoomId,
}: FarmerColdRoomDetailsProps) => {
    const { user } = useAuth();
    const {
        coldRooms,
        appliedFilters,
        dateRangeLabel,
        selectedColdRoom,
        selectColdRoom,
        bookingDraft,
        setBookingDraft,
        confirmBooking,
    } = useFarmer();

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const room = useMemo(() => {
        if (selectedColdRoom && selectedColdRoom.id === coldRoomId) {
            return selectedColdRoom;
        }
        return (
            coldRooms.find((item) => item.id === coldRoomId) ??
            coldRooms[0] ??
            FARMER_COLD_ROOMS[0]
        );
    }, [coldRoomId, coldRooms, selectedColdRoom]);

    const formattedArrowDateRange = dateRangeLabel.replace(" to ", " → ");

    const handleBackToResults = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(root)/(tabs)/bookings");
        }
    };

    const handleContinueToBooking = () => {
        selectColdRoom(room);
        setIsDrawerOpen(true);
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <FarmerHeader
                fullName={user?.fullName || "John Doe"}
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Pressable
                    accessibilityRole="button"
                    hitSlop={8}
                    onPress={handleBackToResults}
                    style={({ pressed }) => [styles.backRow, pressed && styles.pressed]}
                >
                    <Ionicons name="arrow-back" size={16} color={Colors.primary} />
                    <Text style={styles.backText}>Back to search results</Text>
                </Pressable>

                <ColdRoomHeroCard room={room} />

                <StorageInfoCard room={room} />

                <WeeklyAvailabilityCard
                    availability={room.weeklyAvailability}
                    totalCrates={room.totalCrates}
                />

                <ReserveSpaceCard
                    dateRangeDisplay={formattedArrowDateRange}
                    crates={appliedFilters.crates}
                    availableCrates={room.availableCrates}
                    pricePerCratePerDay={room.pricePerCratePerDay}
                    onContinueToBooking={handleContinueToBooking}
                />
            </ScrollView>

            <ReserveSpaceDrawer
                visible={isDrawerOpen}
                room={room}
                initialFilters={appliedFilters}
                bookingDraft={bookingDraft}
                onSaveDraft={setBookingDraft}
                onConfirmBooking={confirmBooking}
                onClose={() => setIsDrawerOpen(false)}
            />
        </SafeAreaView>
    );
};

export default FarmerColdRoomDetails;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 18,
        paddingTop: 14,
        paddingBottom: 28,
        gap: 16,
    },
    backRow: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
    },
    backText: {
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "600",
        color: Colors.primary,
    },
    pressed: {
        opacity: 0.75,
    },
});