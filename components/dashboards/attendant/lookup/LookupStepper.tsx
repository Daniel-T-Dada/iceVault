import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export type LookupStepNumber = 1 | 2 | 3;

interface StepItem {
    number: LookupStepNumber;
    label: string;
}

const STEPS: StepItem[] = [
    { number: 1, label: "Lookup" },
    { number: 2, label: "Verify" },
    { number: 3, label: "Check-in" },
];

interface LookupStepperProps {
    currentStep: LookupStepNumber;
}

const LookupStepper = ({ currentStep }: LookupStepperProps) => {
    return (
        <View style={styles.container}>
            {STEPS.map((step, index) => {
                const isActive = step.number === currentStep;
                const isCompleted = step.number < currentStep;
                const isHighlighted = isActive || isCompleted;

                return (
                    <React.Fragment key={step.number}>
                        <View style={styles.stepItem}>
                            <View
                                style={[
                                    styles.circle,
                                    isHighlighted ? styles.circleActive : styles.circleInactive,
                                ]}
                            >
                                {isCompleted ? (
                                    <Ionicons
                                        name="checkmark"
                                        size={13}
                                        color={Colors.onPrimary}
                                    />
                                ) : (
                                    <Text
                                        style={[
                                            styles.stepNumber,
                                            isHighlighted
                                                ? styles.stepNumberActive
                                                : styles.stepNumberInactive,
                                        ]}
                                    >
                                        {step.number}
                                    </Text>
                                )}
                            </View>

                            <Text
                                style={[
                                    styles.stepLabel,
                                    isHighlighted
                                        ? styles.stepLabelActive
                                        : styles.stepLabelInactive,
                                ]}
                            >
                                {step.label}
                            </Text>
                        </View>

                        {index < STEPS.length - 1 ? (
                            <View
                                style={[
                                    styles.connector,
                                    isCompleted && styles.connectorCompleted,
                                ]}
                            />
                        ) : null}
                    </React.Fragment>
                );
            })}
        </View>
    );
};

export default LookupStepper;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },
    stepItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    circle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    circleActive: {
        backgroundColor: Colors.primary,
    },
    circleInactive: {
        backgroundColor: Colors.inverseOnSurface,
    },
    stepNumber: {
        fontSize: 12,
        fontWeight: "700",
    },
    stepNumberActive: {
        color: Colors.onPrimary,
    },
    stepNumberInactive: {
        color: Colors.outline,
    },
    stepLabel: {
        fontSize: 13,
        lineHeight: 18,
    },
    stepLabelActive: {
        fontWeight: "600",
        color: Colors.primary,
    },
    stepLabelInactive: {
        fontWeight: "500",
        color: Colors.outline,
    },
    connector: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.borderLight,
    },
    connectorCompleted: {
        backgroundColor: Colors.primary,
    },
});