import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { Image, type ImageSource } from "expo-image";
import { Tabs } from "expo-router";
import {
    Pressable,
    StyleSheet,
    View,
    type PressableProps,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type UserRole = "farmer" | "attendant" | "operator";
type TabRouteName =
    | "dashboard"
    | "facilities"
    | "bookings"
    | "storage"
    | "more";

interface RoleTabConfig {
    name: TabRouteName;
    title: string;
    icon: ImageSource;
}

type CleanTabBarButtonProps = Pick<
    PressableProps,
    | "children"
    | "onPress"
    | "accessibilityState"
    | "accessibilityLabel"
    | "testID"
    | "style"
> & {
    onLongPress?: PressableProps["onLongPress"] | null;
};

const TAB_ROUTES: TabRouteName[] = [
    "dashboard",
    "facilities",
    "bookings",
    "storage",
    "more",
];

const ICONS = {
    dashboard: require("@/assets/icons/dashboard.svg"),
    cold: require("@/assets/icons/cold.svg"),
    calendar: require("@/assets/icons/calendar.svg"),
    storage: require("@/assets/icons/storage.svg"),
    crate: require("@/assets/icons/crate.svg"),
    more: require("@/assets/icons/more.svg"),
} as const;

const ROLE_TABS: Record<UserRole, RoleTabConfig[]> = {
    farmer: [
        { name: "dashboard", title: "Dashboard", icon: ICONS.dashboard },
        { name: "bookings", title: "Bookings", icon: ICONS.calendar },
        { name: "storage", title: "Storage", icon: ICONS.storage },
        { name: "more", title: "More", icon: ICONS.more },
    ],
    attendant: [
        { name: "dashboard", title: "Dashboard", icon: ICONS.dashboard },
        { name: "bookings", title: "Bookings", icon: ICONS.calendar },
        { name: "storage", title: "Operations", icon: ICONS.crate },
        { name: "more", title: "More", icon: ICONS.more },
    ],
    operator: [
        { name: "dashboard", title: "Dashboard", icon: ICONS.dashboard },
        { name: "facilities", title: "Facilities", icon: ICONS.cold },
        { name: "bookings", title: "Bookings", icon: ICONS.calendar },
        { name: "storage", title: "Inventory", icon: ICONS.crate },
        { name: "more", title: "More", icon: ICONS.more },
    ],
};

const CleanTabBarButton = ({
    children,
    onPress,
    onLongPress,
    accessibilityState,
    accessibilityLabel,
    testID,
    style,
}: CleanTabBarButtonProps) => {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={accessibilityState}
            accessibilityLabel={accessibilityLabel}
            testID={testID}
            onPress={onPress}
            onLongPress={onLongPress ?? undefined}
            android_ripple={{ color: "transparent" }}
            style={(state) => [
                typeof style === "function" ? style(state) : style,
                styles.tabButton,
                state.pressed && styles.tabButtonPressed,
            ]}
        >
            {children}
        </Pressable>
    );
};

const TabsLayout = () => {
    const insets = useSafeAreaInsets();
    const bottomPadding = Math.max(insets.bottom, 10);
    const { user } = useAuth();

    const role: UserRole = (user?.role as UserRole) ?? "farmer";
    const activeTabs = ROLE_TABS[role];

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.gray,
                tabBarButton: (props) => <CleanTabBarButton {...props} />,
                tabBarStyle: {
                    backgroundColor: Colors.surface,
                    borderTopWidth: 1,
                    borderTopColor: Colors.borderLight,
                    height: 74 + bottomPadding,
                    paddingBottom: bottomPadding,
                    paddingTop: 8,
                },
                tabBarIconStyle: {
                    width: 56,
                    height: 32,
                    marginBottom: 2,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: "600",
                    marginTop: 2,
                },
            }}
        >
            {TAB_ROUTES.map((routeName) => {
                const tab = activeTabs.find((item) => item.name === routeName);

                return (
                    <Tabs.Screen
                        key={routeName}
                        name={routeName}
                        options={
                            tab
                                ? {
                                    title: tab.title,
                                    tabBarIcon: ({ focused, color, size }) => (
                                        <View
                                            style={[
                                                styles.iconPill,
                                                focused && styles.iconPillActive,
                                            ]}
                                        >
                                            <Image
                                                source={tab.icon}
                                                style={{
                                                    width: size ?? 22,
                                                    height: size ?? 22,
                                                    tintColor: color,
                                                }}
                                            />
                                        </View>
                                    ),
                                }
                                : {
                                    href: null,
                                }
                        }
                    />
                );
            })}
        </Tabs>
    );
};

export default TabsLayout;

const styles = StyleSheet.create({
    tabButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
    },
    tabButtonPressed: {
        opacity: 0.75,
    },
    iconPill: {
        width: 56,
        height: 32,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
    },
    iconPillActive: {
        backgroundColor: "#d9ede1",
    },
});