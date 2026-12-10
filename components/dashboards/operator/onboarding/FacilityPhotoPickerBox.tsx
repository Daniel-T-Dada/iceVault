


import { MAX_FACILITY_PHOTOS } from "@/constants/operator";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface FacilityPhotoPickerBoxProps {
    photoUris: string[];
    onChangePhotos: (uris: string[]) => void;
    onError?: (message: string) => void;
}

const FacilityPhotoPickerBox = ({
    photoUris,
    onChangePhotos,
    onError,
}: FacilityPhotoPickerBoxProps) => {
    const handleBrowseFiles = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            onError?.("Media library permission is required to upload facility photos.");
            return;
        }

        const remainingSlots = Math.max(MAX_FACILITY_PHOTOS - photoUris.length, 1);

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsMultipleSelection: true,
            selectionLimit: remainingSlots,
            quality: 0.8,
        });

        if (!result.canceled && result.assets.length > 0) {
            const newlyPicked = result.assets.map((asset) => asset.uri);
            const merged = Array.from(new Set([...photoUris, ...newlyPicked])).slice(
                0,
                MAX_FACILITY_PHOTOS,
            );
            onChangePhotos(merged);
        }
    };

    const handleRemovePhoto = (uriToRemove: string) => {
        onChangePhotos(photoUris.filter((uri) => uri !== uriToRemove));
    };

    return (
        <View style={styles.dropzone}>
            <Ionicons name="add" size={24} color={Colors.primary} />

            <Text style={styles.title}>Add facility photos</Text>
            <Text style={styles.subtitle}>
                JPG or PNG · Show the exterior, cold room and loading area.
            </Text>

            <Pressable
                accessibilityRole="button"
                disabled={photoUris.length >= MAX_FACILITY_PHOTOS}
                onPress={handleBrowseFiles}
                style={({ pressed }) => [
                    styles.browseButton,
                    photoUris.length >= MAX_FACILITY_PHOTOS && styles.disabled,
                    pressed && styles.pressed,
                ]}
            >
                <Ionicons name="add" size={16} color={Colors.primary} />
                <Text style={styles.browseButtonText}>Browse files</Text>
            </Pressable>

            {photoUris.length > 0 ? (
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.previewList}
                >
                    {photoUris.map((uri) => (
                        <View key={uri} style={styles.thumbWrap}>
                            <Image source={{ uri }} style={styles.thumbImage} contentFit="cover" />
                            <Pressable
                                accessibilityLabel="Remove photo"
                                accessibilityRole="button"
                                hitSlop={6}
                                onPress={() => handleRemovePhoto(uri)}
                                style={styles.removeBadge}
                            >
                                <Ionicons name="close" size={12} color={Colors.onPrimary} />
                            </Pressable>
                        </View>
                    ))}
                </ScrollView>
            ) : null}
        </View>
    );
};

export default FacilityPhotoPickerBox;

const styles = StyleSheet.create({
    dropzone: {
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surfaceLow,
        paddingHorizontal: 16,
        paddingVertical: 20,
        alignItems: "center",
        gap: 8,
    },
    title: {
        fontSize: 15,
        lineHeight: 20,
        fontWeight: "700",
        color: Colors.onSurface,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 17,
        fontWeight: "400",
        color: Colors.outline,
        textAlign: "center",
        paddingHorizontal: 8,
    },
    browseButton: {
        width: "100%",
        height: 44,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        backgroundColor: Colors.surface,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        marginTop: 6,
    },
    browseButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.primary,
    },
    previewList: {
        flexDirection: "row",
        gap: 10,
        paddingTop: 10,
    },
    thumbWrap: {
        width: 64,
        height: 64,
        borderRadius: 10,
        overflow: "hidden",
        position: "relative",
    },
    thumbImage: {
        width: "100%",
        height: "100%",
    },
    removeBadge: {
        position: "absolute",
        top: 4,
        right: 4,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: "rgba(15, 23, 42, 0.72)",
        alignItems: "center",
        justifyContent: "center",
    },
    disabled: {
        opacity: 0.45,
    },
    pressed: {
        opacity: 0.85,
    },
});