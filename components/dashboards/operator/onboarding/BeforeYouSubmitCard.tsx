


import { REGISTER_FACILITY_CHECKLIST } from "@/constants/operator";
import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

const BeforeYouSubmitCard = () => {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>Before you submit</Text>

            <View style={styles.list}>
                {REGISTER_FACILITY_CHECKLIST.map((item) => (
                    <View key={item} style={styles.row}>
                        <Ionicons
                            name="checkmark-circle"
                            size={18}
                            color={Colors.primary}
                        />
                        <Text style={styles.itemText}>{item}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};

export default BeforeYouSubmitCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#d9ede1",
        borderRadius: 18,
        padding: 18,
        gap: 14,
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        fontWeight: "700",
        color: Colors.onSurface,
    },
    list: {
        gap: 12,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    itemText: {
        flex: 1,
        fontSize: 13,
        lineHeight: 18,
        fontWeight: "400",
        color: Colors.onSurfaceVariant,
    },
});