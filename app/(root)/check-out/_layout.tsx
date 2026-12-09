import { Stack } from "expo-router";

const CheckOutLayout = () => {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="receipt" />
        </Stack>
    );
};

export default CheckOutLayout;
