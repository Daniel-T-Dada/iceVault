


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { ConditionPhotoItem } from "./types";

interface ConditionNotesPhotosCardProps {
  notes: string;
  onChangeNotes: (text: string) => void;
  photos: ConditionPhotoItem[];
  maxPhotos?: number;
  onAddPhoto: () => void;
  onRemovePhoto: (id: string) => void;
  errorMessage?: string | null;
}

const ConditionNotesPhotosCard = ({
  notes,
  onChangeNotes,
  photos,
  maxPhotos = 4,
  onAddPhoto,
  onRemovePhoto,
  errorMessage,
}: ConditionNotesPhotosCardProps) => {
  const canAddMore = photos.length < maxPhotos;

  return (
    <View style={styles.card}>
      {/* Condition notes */}
      <View style={styles.notesGroup}>
        <Text style={styles.label}>
          Condition notes <Text style={styles.required}>*</Text>
        </Text>

        <TextInput
          value={notes}
          onChangeText={onChangeNotes}
          placeholder="Produce is firm, clean and suitable for storage."
          placeholderTextColor={Colors.gray}
          multiline
          textAlignVertical="top"
          style={[
            styles.textArea,
            errorMessage ? styles.textAreaError : null,
          ]}
        />

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}
      </View>

      {/* Photographs */}
      <View style={styles.photosSection}>
        <View style={styles.photosHeader}>
          <Text style={styles.photosTitle}>Photographs</Text>
          <Text style={styles.photosCounter}>
            {photos.length}/{maxPhotos} photos
          </Text>
        </View>

        <View style={styles.photosGrid}>
          {photos.map((photo, index) => (
            <View key={photo.id} style={styles.photoSlotFilled}>
              <Pressable
                accessibilityLabel={`Remove ${photo.label}`}
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => onRemovePhoto(photo.id)}
                style={styles.removeBtn}
              >
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={Colors.primary}
                />
              </Pressable>

              <Ionicons
                name="images-outline"
                size={22}
                color={Colors.primary}
              />
              <Text style={styles.photoSlotFilledText}>
                Photo {index + 1}
              </Text>
            </View>
          ))}

          {canAddMore ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add produce photo"
              onPress={onAddPhoto}
              style={({ pressed }) => [
                styles.photoSlotAdd,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="camera-outline"
                size={22}
                color={Colors.primary}
              />
              <Text style={styles.photoSlotAddText}>Add photo</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default ConditionNotesPhotosCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 16,
    gap: 18,
  },
  notesGroup: {
    gap: 8,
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
  textArea: {
    minHeight: 84,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: Colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.onSurface,
  },
  textAreaError: {
    borderColor: "#dc2626",
  },
  errorText: {
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "500",
    color: "#dc2626",
  },
  photosSection: {
    gap: 12,
  },
  photosHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  photosTitle: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    color: Colors.onSurface,
  },
  photosCounter: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "400",
    color: Colors.outline,
  },
  photosGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  photoSlotFilled: {
    width: "48%",
    height: 92,
    borderRadius: 12,
    backgroundColor: "#dcfce7",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    position: "relative",
  },
  removeBtn: {
    position: "absolute",
    top: 8,
    right: 8,
  },
  photoSlotFilledText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600",
    color: Colors.primary,
  },
  photoSlotAdd: {
    width: "48%",
    height: 92,
    borderRadius: 12,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: Colors.primary,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  photoSlotAddText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600",
    color: Colors.primary,
  },
  pressed: {
    opacity: 0.8,
  },
});