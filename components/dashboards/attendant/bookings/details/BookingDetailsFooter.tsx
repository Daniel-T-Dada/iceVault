


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface BookingDetailsFooterProps {
  onProceedToCheckIn: () => void;
  disabled?: boolean;
}

const BookingDetailsFooter = ({
  onProceedToCheckIn,
  disabled = false,
}: BookingDetailsFooterProps) => {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 16);

  return (
    <View style={[styles.container, { paddingBottom: bottomPadding }]}>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={onProceedToCheckIn}
        style={({ pressed }) => [
          styles.primaryButton,
          disabled && styles.disabled,
          pressed && !disabled && styles.pressed,
        ]}
      >
        <Ionicons name="arrow-forward" size={20} color={Colors.onPrimary} />
        <Text style={styles.primaryButtonText}>Proceed to check-in</Text>
      </Pressable>
    </View>
  );
};

export default BookingDetailsFooter;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingHorizontal: 18,
    paddingTop: 14,
  },
  primaryButton: {
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.onPrimary,
  },
  disabled: {
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.85,
  },
});