

import FarmerHeader from "@/components/dashboards/farmer/bookings/FarmerHeader";
import {
    FARMER_CHECKOUT_REMINDER,
    FARMER_STORAGE_OVERVIEW_STATS,
} from "@/constants/farmer";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useFarmer } from "@/contexts/FarmerContext";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CheckoutReminderCard from "./storage/CheckoutReminderCard";
import ManageStorageDrawer from "./storage/ManageStorageDrawer";
import StorageOverviewHeader from "./storage/StorageOverviewHeader";
import StorageRecordsSection from "./storage/StorageRecordsSection";
import StorageStatsGrid from "./storage/StorageStatsGrid";
import type { FarmerStorageRecord } from "./storage/types";

const FarmerStorage = () => {
    const { user } = useAuth();
    const { storageRecords, extendStorageRecord, requestEarlyCheckout } =
        useFarmer();
    const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);

    const selectedRecord = useMemo(
        () =>
            storageRecords.find((item) => item.id === selectedRecordId) ?? null,
        [selectedRecordId, storageRecords],
    );

    const handleManageStorage = (record: FarmerStorageRecord) => {
        setSelectedRecordId(record.id);
    };

    const handleViewReminderBooking = () => {
        const targetRecord =
            storageRecords.find(
                (item) => item.id === FARMER_CHECKOUT_REMINDER.recordId,
            ) ?? storageRecords[0];

        if (targetRecord) {
            setSelectedRecordId(targetRecord.id);
        }
    };

    const handleConfirmExtension = async (
        record: FarmerStorageRecord,
        extraDays: number,
        additionalFee: number,
    ) => {
        return extendStorageRecord(record.id, extraDays, additionalFee);
    };

    const handleRequestEarlyCheckout = async (record: FarmerStorageRecord) => {
        await requestEarlyCheckout(record.id);
    };

    const handleBackToDashboard = () => {
        setSelectedRecordId(null);
        router.replace("/(root)/(tabs)/dashboard");
    };

    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <FarmerHeader
                fullName={user?.fullName || "Amina Okafor"}
                onPressProfile={() => router.push("/(root)/(tabs)/more")}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <StorageOverviewHeader
                    onPressFindStorage={() => router.push("/(root)/(tabs)/bookings")}
                />

                <StorageStatsGrid stats={FARMER_STORAGE_OVERVIEW_STATS} />

                <StorageRecordsSection
                    records={storageRecords}
                    onPressManage={handleManageStorage}
                />

                <CheckoutReminderCard
                    reminder={FARMER_CHECKOUT_REMINDER}
                    onPressViewBooking={handleViewReminderBooking}
                />
            </ScrollView>

            <ManageStorageDrawer
                visible={Boolean(selectedRecord)}
                record={selectedRecord}
                onClose={() => setSelectedRecordId(null)}
                onConfirmExtension={handleConfirmExtension}
                onRequestEarlyCheckout={handleRequestEarlyCheckout}
                onBackToDashboard={handleBackToDashboard}
            />
        </SafeAreaView>
    );
};

export default FarmerStorage;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 18,
        paddingBottom: 28,
        gap: 20,
    },
});