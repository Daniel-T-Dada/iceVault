


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker, type Region } from "react-native-maps";
import type { ColdRoomFacility } from "./types";

interface ColdRoomMapPreviewProps {
    rooms: ColdRoomFacility[];
    areaLabel?: string;
    expanded?: boolean;
    onSelectPin: (room: ColdRoomFacility) => void;
}

const DEFAULT_LAGOS_REGION: Region = {
    latitude: 6.595,
    longitude: 3.55,
    latitudeDelta: 0.35,
    longitudeDelta: 0.65,
};

const ColdRoomMapPreview = ({
    rooms,
    areaLabel = "Lagos Lagoon",
    expanded = false,
    onSelectPin,
}: ColdRoomMapPreviewProps) => {
    const mapRef = useRef<MapView | null>(null);

    useEffect(() => {
        if (!mapRef.current || rooms.length === 0) return;

        const coords = rooms.map((room) => room.coordinates);
        mapRef.current.fitToCoordinates(coords, {
            edgePadding: { top: 48, right: 48, bottom: 64, left: 48 },
            animated: true,
        });
    }, [rooms]);

    return (
        <View style={[styles.mapCard, expanded && styles.mapCardExpanded]}>
            <MapView
                ref={mapRef}
                initialRegion={DEFAULT_LAGOS_REGION}
                showsCompass={false}
                showsScale={false}
                toolbarEnabled={false}
                style={StyleSheet.absoluteFill}
            >
                {rooms.map((room) => (
                    <Marker
                        key={room.id}
                        coordinate={room.coordinates}
                        title={room.name}
                        description={`${room.location} · ₦${room.pricePerCratePerDay}/crate/day`}
                        tracksViewChanges={false}
                        onPress={() => onSelectPin(room)}
                    >
                        <View style={styles.pinContainer}>
                            <View style={styles.pinBubble}>
                                <Ionicons
                                    name="snow-outline"
                                    size={12}
                                    color={Colors.onPrimary}
                                />
                                <Text style={styles.pinText}>₦{room.pricePerCratePerDay}</Text>
                            </View>
                            <View style={styles.pinPointer} />
                        </View>
                    </Marker>
                ))}
            </MapView>

            <View pointerEvents="none" style={styles.bottomBar}>
                <View style={styles.countPill}>
                    <Ionicons name="location" size={14} color={Colors.primary} />
                    <Text style={styles.countPillText}>
                        {rooms.length} {rooms.length === 1 ? "cold room" : "cold rooms"} in
                        this area
                    </Text>
                </View>

                <Text style={styles.areaLabel}>{areaLabel}</Text>
            </View>
        </View>
    );
};

export default ColdRoomMapPreview;

const styles = StyleSheet.create({
    mapCard: {
        height: 230,
        borderRadius: 16,
        backgroundColor: "#dfece5",
        borderWidth: 1,
        borderColor: Colors.borderLight,
        overflow: "hidden",
        position: "relative",
    },
    mapCardExpanded: {
        height: 360,
    },
    pinContainer: {
        alignItems: "center",
    },
    pinBubble: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        shadowColor: "#000",
        shadowOpacity: 0.16,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },
    pinText: {
        fontSize: 11,
        fontWeight: "700",
        color: Colors.onPrimary,
    },
    pinPointer: {
        width: 8,
        height: 8,
        backgroundColor: Colors.primary,
        transform: [{ rotate: "45deg" }],
        marginTop: -4,
    },
    bottomBar: {
        position: "absolute",
        left: 12,
        right: 12,
        bottom: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    countPill: {
        backgroundColor: Colors.surface,
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 999,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 1 },
        elevation: 2,
    },
    countPillText: {
        fontSize: 11,
        fontWeight: "600",
        color: Colors.onSurface,
    },
    areaLabel: {
        fontSize: 11,
        fontWeight: "600",
        color: Colors.onSurface,
        backgroundColor: "rgba(255, 255, 255, 0.85)",
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 999,
        overflow: "hidden",
    },
});