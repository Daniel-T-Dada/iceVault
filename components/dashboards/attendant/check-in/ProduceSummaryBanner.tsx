


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface ProduceSummaryBannerProps {
    produceType: string;
    farmerName: string;
    actualReceived: number;
    unit: string;
    bookingCode: string;
}

const ProduceSummaryBanner = ({
    produceType,
    farmerName,
    actualReceived,
    unit,
    bookingCode,
}: ProduceSummaryBannerProps) => {
    return (
        <View style={styles.banner}>
            <View style={styles.iconWrap}>
                <Ionicons name="archive-outline" size={20} color={Colors.primary} />
            </View>

            <View style={styles.textBlock}>
                <Text style={styles.title} numberOfLines={1}>
                    {produceType} from {farmerName}
                </Text>
                <Text style={styles.subtitle} numberOfLines={1}>
                    {actualReceived} {unit.toLowerCase()} to assess · {bookingCode}
                </Text>
            </View>
        </View>
    );
};

export default ProduceSummaryBanner;

const styles = StyleSheet.create({
    banner: {
        backgroundColor: Colors.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.borderLight,
        paddingHorizontal: 14,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    iconWrap: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: "#f0fdf4",
        alignItems: "center",
        justifyContent: "center",
    },
    textBlock: {
        flex: 1,
        gap: 2,
    },
    title: {
        fontSize: 14,
        lineHeight: 19,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    subtitle: {
        fontSize: 12,
        lineHeight: 16,
        fontWeight: "400",
        color: Colors.outline,
    },
});