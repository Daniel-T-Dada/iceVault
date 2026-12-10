import OperatorHeader from "@/components/dashboards/operator/OperatorHeader";
import { Colors } from "@/constants/theme";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface OperatorPlaceholderScreenProps {
    title: string;
    subtitle: string;
}

const OperatorPlaceholderScreen = ({
    title,
    subtitle,
}: OperatorPlaceholderScreenProps) => {
    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <StatusBar style="dark" />
            <OperatorHeader
                onPressNotifications={() =>
                    router.push("/(root)/notifications" as unknown as Href)
                }
                onPressProfile={() => router.push("/(root)/profile" as unknown as Href)}
            />

            <View style={styles.container}>
                <Text style={styles.eyebrow}>OPERATOR WORKSPACE</Text>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
        </SafeAreaView>
    );
};

export default OperatorPlaceholderScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    container: {
        flex: 1,
        paddingHorizontal: 18,
        paddingTop: 22,
        gap: 6,
    },
    eyebrow: {
        fontSize: 11,
        lineHeight: 15,
        fontWeight: "700",
        color: Colors.primary,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 24,
        lineHeight: 30,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "400",
        color: Colors.outline,
    },
});