

import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ConditionOption, ProduceConditionRating } from "./types";

interface ProduceConditionCardProps {
  options: ConditionOption[];
  selectedCondition: ProduceConditionRating;
  onSelectCondition: (condition: ProduceConditionRating) => void;
}

const ProduceConditionCard = ({
  options,
  selectedCondition,
  onSelectCondition,
}: ProduceConditionCardProps) => {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Produce condition</Text>

      <View style={styles.optionsList}>
        {options.map((option) => {
          const isSelected = option.value === selectedCondition;

          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              onPress={() => onSelectCondition(option.value)}
              style={({ pressed }) => [
                styles.optionBox,
                isSelected ? styles.optionBoxActive : styles.optionBoxInactive,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.optionTextBlock}>
                <Text
                  style={[
                    styles.optionTitle,
                    isSelected && styles.optionTitleActive,
                  ]}
                >
                  {option.label}
                </Text>
                <Text style={styles.optionDescription}>
                  {option.description}
                </Text>
              </View>

              {isSelected ? (
                <Ionicons
                  name="checkmark-circle-outline"
                  size={22}
                  color={Colors.primary}
                />
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default ProduceConditionCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 16,
    gap: 14,
  },
  sectionTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "700",
    color: Colors.onSurface,
  },
  optionsList: {
    gap: 12,
  },
  optionBox: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  optionBoxActive: {
    backgroundColor: "#dcfce7",
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  optionBoxInactive: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  optionTextBlock: {
    flex: 1,
    gap: 3,
  },
  optionTitle: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "700",
    color: Colors.onSurface,
  },
  optionTitleActive: {
    color: Colors.primary,
  },
  optionDescription: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "400",
    color: Colors.outline,
  },
  pressed: {
    opacity: 0.85,
  },
});