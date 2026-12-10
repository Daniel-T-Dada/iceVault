


import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const OperatorFacilitiesTabScreen = () => {
    return (
        <SafeAreaView edges={["top"]} style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.title}>Facilities</Text>
            </View>
        </SafeAreaView>
    );
};

export default OperatorFacilitiesTabScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceLow,
    },
    container: {
        flex: 1,
        paddingHorizontal: 18,
        paddingTop: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        color: Colors.onSurface,
    },
});