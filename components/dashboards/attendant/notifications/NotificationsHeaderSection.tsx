


import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

interface NotificationsHeaderSectionProps {
    unreadCount: number;
}

const NotificationsHeaderSection = ({
    unreadCount,
}: NotificationsHeaderSectionProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.textBlock}>
                <Text style={styles.eyebrow}>WORKSPACE UPDATES</Text>
                <Text style={styles.title}>Notifications</Text>
                <Text style={styles.subtitle}>
                    Stay informed about arrivals, check-ins, releases and operator
                    decisions.
                </Text>
            </View>

            {unreadCount > 0 ? (
                <View style={styles.unreadPill}>
                    <Text style={styles.unreadPillText}>{unreadCount} unread</Text>
                </View>
            ) : null}
        </View>
    );
};

export default NotificationsHeaderSection;

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },
    textBlock: {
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
    unreadPill: {
        alignSelf: "flex-start",
        backgroundColor: "#dcfce7",
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 999,
    },
    unreadPillText: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "700",
        color: Colors.primary,
    },
});