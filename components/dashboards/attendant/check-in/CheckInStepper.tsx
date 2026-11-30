


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Fragment } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CheckInStepNumber } from "./types";

interface StepConfig {
    number: CheckInStepNumber;
    label: string;
}

const CHECKIN_STEPS: StepConfig[] = [
    { number: 1, label: "Details" },
    { number: 2, label: "Condition" },
    { number: 3, label: "Review" },
    { number: 4, label: "Confirmed" },
];

interface CheckInStepperProps {
    currentStep: CheckInStepNumber;
}

const CheckInStepper = ({ currentStep }: CheckInStepperProps) => {
    return (
        <View style={styles.card}>
            {CHECKIN_STEPS.map((step, index) => {
                const isActive = step.number === currentStep;
                const isCompleted = step.number < currentStep;
                const isHighlighted = isActive || isCompleted;

                return (
                    <Fragment key={step.number}>
                        <View style={styles.stepColumn}>
                            <View
                                style={[
                                    styles.circle,
                                    isActive
                                        ? styles.circleActive
                                        : isCompleted
                                            ? styles.circleCompleted
                                            : styles.circleInactive,
                                ]}
                            >
                                {isCompleted ? (
                                    <Ionicons
                                        name="checkmark"
                                        size={13}
                                        color={Colors.primary}
                                    />
                                ) : (
                                    <Text
                                        style={[
                                            styles.stepNumber,
                                            isActive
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

                        {index < CHECKIN_STEPS.length - 1 ? (
                            <View
                                style={[
                                    styles.connector,
                                    isCompleted && styles.connectorCompleted,
                                ]}
                            />
                        ) : null}
                    </Fragment>
                );
            })}
        </View>
    );
};

export default CheckInStepper;

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 14,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    stepColumn: {
        alignItems: "center",
        gap: 6,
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
    circleCompleted: {
        backgroundColor: "#dcfce7",
    },
    circleInactive: {
        backgroundColor: Colors.surfaceLow,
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
        fontSize: 11,
        lineHeight: 15,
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
        marginBottom: 18,
        marginHorizontal: 4,
    },
    connectorCompleted: {
        backgroundColor: Colors.primary,
    },
});