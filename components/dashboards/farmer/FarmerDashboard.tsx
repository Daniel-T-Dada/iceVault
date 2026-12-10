import Button from "@/components/UI/Button";
import { Colors } from "@/constants/theme";
import { useAuth } from "@/contexts/AuthContext";
import { useFarmer } from "@/contexts/FarmerContext";
import { Image, ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SNOWFLAKE_ICON = require("@/assets/icons/snowflake.svg");
const LEAVES_ICON = require("@/assets/icons/protective-leaves.svg");
const BELL_ICON = require("@/assets/icons/notifications.svg");
const HERO_COLDROOM = require("@/assets/images/dashboard/hero-solar-coldroom.png");
const SEARCH_WHITE_ICON = require("@/assets/icons/search-white.svg");
const CRATE_GREEN_ICON = require("@/assets/icons/crate-green.svg");
const CALENDAR_GREEN_ICON = require("@/assets/icons/calendar-green.svg");
const RECEIPT_GREEN_ICON = require("@/assets/icons/receipt-green.svg");
const CRATE_WHITE_ICON = require("@/assets/icons/crate-white.svg");
const SNOWFLAKE_TEAL_ICON = require("@/assets/icons/snowflake-teal.svg");
const SEARCH_GREEN_ICON = require("@/assets/icons/search-green.svg");
const ARROW_RIGHT_GREEN_ICON = require("@/assets/icons/arrow-right-green.svg");

interface OverviewStat {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  icon: ImageSource;
}

interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  icon: ImageSource;
  route: "/(root)/(tabs)/bookings" | "/(root)/(tabs)/storage";
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "find",
    title: "Find cold storage",
    subtitle: "Compare nearby facilities",
    icon: SEARCH_GREEN_ICON,
    route: "/(root)/(tabs)/bookings",
  },
  {
    id: "storage",
    title: "My storage",
    subtitle: "Track produce and fees",
    icon: CRATE_GREEN_ICON,
    route: "/(root)/(tabs)/storage",
  },
  {
    id: "payments",
    title: "Payments",
    subtitle: "View receipts and records",
    icon: RECEIPT_GREEN_ICON,
    route: "/(root)/(tabs)/storage",
  },
];

function getInitials(fullName?: string): string {
  if (!fullName?.trim()) return "AO";
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const FarmerDashboard = () => {
  const { user } = useAuth();
  const { activeStorageRecords, storageRecords, unreadNotificationsCount } =
    useFarmer();
  const initials = getInitials(user?.fullName);

  const overviewStats = useMemo<OverviewStat[]>(() => {
    const totalCrates = activeStorageRecords.reduce(
      (sum, item) => sum + item.crates,
      0,
    );
    const totalFees = storageRecords.reduce(
      (sum, item) => sum + item.totalFee,
      0,
    );

    return [
      {
        id: "crates",
        label: "Crates protected",
        value: String(totalCrates),
        sublabel: "Across your active bookings",
        icon: CRATE_GREEN_ICON,
      },
      {
        id: "active",
        label: "Active storage",
        value: String(activeStorageRecords.length),
        sublabel: "Bookings in progress",
        icon: CALENDAR_GREEN_ICON,
      },
      {
        id: "fees",
        label: "Storage fees",
        value: `₦${totalFees.toLocaleString()}`,
        sublabel: "Current total",
        icon: RECEIPT_GREEN_ICON,
      },
    ];
  }, [activeStorageRecords, storageRecords]);

  const featuredRecord = activeStorageRecords[0] ?? null;

  const progressWidth = useMemo(() => {
    if (!featuredRecord || !featuredRecord.totalDays) return "62%";
    const used = featuredRecord.daysUsed ?? 1;
    const pct = Math.min(
      100,
      Math.max(15, Math.round((used / featuredRecord.totalDays) * 100)),
    );
    return `${pct}%` as const;
  }, [featuredRecord]);

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.logoFrame}>
            <Image
              source={SNOWFLAKE_ICON}
              contentFit="contain"
              style={styles.logoSnowflake}
            />
            <Image
              source={LEAVES_ICON}
              contentFit="contain"
              style={styles.logoLeaves}
            />
          </View>
          <Text style={styles.brandText}>
            <Text style={styles.brandIce}>ICE</Text>{" "}
            <Text style={styles.brandVault}>VAULT</Text>
          </Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            accessibilityLabel="Notifications"
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => router.push("/(root)/notifications")}
            style={({ pressed }) => [
              styles.bellButton,
              pressed && styles.pressed,
            ]}
          >
            <Image
              source={BELL_ICON}
              contentFit="contain"
              style={styles.bellIcon}
            />
            {unreadNotificationsCount > 0 ? (
              <View style={styles.bellBadgeDot} />
            ) : null}
          </Pressable>

          <Pressable
            accessibilityLabel="Open profile"
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => router.push("/(root)/(tabs)/more")}
            style={({ pressed }) => [
              styles.avatarCircle,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.avatarText}>{initials}</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Image
            source={HERO_COLDROOM}
            contentFit="cover"
            style={StyleSheet.absoluteFill}
          />
          <LinearGradient
            colors={["rgba(5, 55, 37, 0)", "rgba(5, 55, 37, 0.92)"]}
            locations={[0.18, 0.52]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>
              Keep Your Produce Fresh with IceVault
            </Text>
            <Text style={styles.heroSubtitle}>
              Find trusted cold storage nearby, reserve space and track every
              crate from one place.
            </Text>
            <Button
              title="Find a coldroom"
              leftIcon={
                <Image
                  source={SEARCH_WHITE_ICON}
                  contentFit="contain"
                  style={styles.searchWhiteIcon}
                />
              }
              onPress={() => router.push("/(root)/(tabs)/bookings")}
            />
          </View>
        </View>

        <View style={styles.statsContainer}>
          {overviewStats.map((stat) => (
            <View key={stat.id} style={styles.statCard}>
              <View style={styles.statIconBadge}>
                <Image
                  source={stat.icon}
                  contentFit="contain"
                  style={styles.statIcon}
                />
              </View>
              <View style={styles.statTextGroup}>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statSublabel}>{stat.sublabel}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>YOUR PRODUCE</Text>
              <Text style={styles.sectionTitle}>Active storage</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              hitSlop={8}
              onPress={() => router.push("/(root)/(tabs)/storage")}
            >
              <Text style={styles.viewAllText}>View all</Text>
            </Pressable>
          </View>

          {featuredRecord ? (
            <View style={styles.storageInnerCard}>
              <View style={styles.storageTopRow}>
                <View style={styles.storageIconBox}>
                  <Image
                    source={CRATE_WHITE_ICON}
                    contentFit="contain"
                    style={styles.storageIcon}
                  />
                </View>

                <View style={styles.storageTitleCol}>
                  <Text style={styles.storageItemTitle}>
                    {featuredRecord.crates} crates of{" "}
                    {featuredRecord.produceType}
                  </Text>
                  <Text style={styles.storageFacility}>
                    {featuredRecord.facilityName}
                  </Text>
                </View>

                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{featuredRecord.status}</Text>
                </View>
              </View>

              <View style={styles.metaGrid}>
                <View style={styles.metaRow}>
                  <View style={styles.metaCell}>
                    <Text style={styles.metaLabel}>Booking code</Text>
                    <Text style={styles.metaValue}>
                      {featuredRecord.bookingCode}
                    </Text>
                  </View>
                  <View style={[styles.metaCell, styles.metaCellDivider]}>
                    <Text style={styles.metaLabel}>Storage ends</Text>
                    <Text style={styles.metaValue}>
                      {featuredRecord.checkOutDateLabel ??
                        featuredRecord.storagePeriod}
                    </Text>
                  </View>
                </View>

                <View style={styles.metaCell}>
                  <Text style={styles.metaLabel}>Current fee</Text>
                  <Text style={styles.metaValue}>
                    ₦{featuredRecord.totalFee.toLocaleString()}
                  </Text>
                </View>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[styles.progressFill, { width: progressWidth }]}
                />
              </View>

              <View style={styles.conditionRow}>
                <Image
                  source={SNOWFLAKE_TEAL_ICON}
                  contentFit="contain"
                  style={styles.conditionIcon}
                />
                <Text style={styles.conditionText}>
                  {featuredRecord.conditionLabel || "Produce condition is good"}
                </Text>
              </View>

              <Button
                title="Manage Storage"
                onPress={() => router.push("/(root)/(tabs)/storage")}
                style={styles.manageButton}
                textStyle={styles.manageButtonText}
              />
            </View>
          ) : (
            <View style={styles.storageInnerCard}>
              <Text style={styles.storageItemTitle}>No active storage yet</Text>
              <Text style={styles.storageFacility}>
                Reserve a nearby cold room to start protecting your harvest.
              </Text>
              <Button
                title="Find a coldroom"
                onPress={() => router.push("/(root)/(tabs)/bookings")}
                style={styles.manageButton}
                textStyle={styles.manageButtonText}
              />
            </View>
          )}
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.quickHeader}>
            <Text style={styles.sectionEyebrow}>GET STARTED</Text>
            <Text style={styles.sectionTitle}>Quick actions</Text>
          </View>

          <View style={styles.quickList}>
            {QUICK_ACTIONS.map((action) => (
              <Pressable
                key={action.id}
                accessibilityRole="button"
                onPress={() => router.push(action.route)}
                style={({ pressed }) => [
                  styles.quickRow,
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.quickIconBox}>
                  <Image
                    source={action.icon}
                    contentFit="contain"
                    style={styles.statIcon}
                  />
                </View>
                <View style={styles.quickTextCol}>
                  <Text style={styles.quickTitle}>{action.title}</Text>
                  <Text style={styles.quickSubtitle}>{action.subtitle}</Text>
                </View>
                <Image
                  source={ARROW_RIGHT_GREEN_ICON}
                  contentFit="contain"
                  style={styles.arrowIcon}
                />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FarmerDashboard;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  header: {
    height: 68,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1.5,
    borderBottomColor: "#e5e5ea",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  logoFrame: {
    width: 31,
    height: 31,
    position: "relative",
  },
  logoSnowflake: {
    position: "absolute",
    top: 2.5,
    left: 4.6,
    width: 21.7,
    height: 17.8,
  },
  logoLeaves: {
    position: "absolute",
    top: 15.6,
    left: 2.9,
    width: 25.2,
    height: 13,
  },
  brandText: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600",
  },
  brandIce: {
    color: Colors.onSurface,
  },
  brandVault: {
    color: Colors.primary,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  bellButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: "#e5e5ea",
    alignItems: "center",
    justifyContent: "center",
  },
  bellIcon: {
    width: 22,
    height: 22,
  },
  bellBadgeDot: {
    position: "absolute",
    top: 7,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "700",
    color: Colors.onPrimary,
  },
  pressed: {
    opacity: 0.78,
  },
  scrollContent: {
    backgroundColor: "#f2f2f7",
    padding: 16,
    gap: 16,
    paddingBottom: 28,
  },
  heroCard: {
    height: 300,
    borderRadius: 18,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  heroContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 10,
  },
  heroTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "600",
    color: Colors.onPrimary,
  },
  heroSubtitle: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.onPrimary,
    letterSpacing: 0.5,
  },
  searchWhiteIcon: {
    width: 20,
    height: 20,
  },
  statsContainer: {
    borderWidth: 1.25,
    borderColor: Colors.borderLight,
    borderRadius: 12,
    gap: 8,
  },
  statCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderWidth: 1.33,
    borderColor: "#f7f2fa",
    borderRadius: 12,
    padding: 15,
    gap: 10,
  },
  statIconBadge: {
    width: 35,
    height: 35,
    borderRadius: 9,
    backgroundColor: "#e7f3eb",
    alignItems: "center",
    justifyContent: "center",
  },
  statIcon: {
    width: 20,
    height: 20,
  },
  statTextGroup: {
    gap: 2,
  },
  statLabel: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.15,
  },
  statSublabel: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  sectionCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1.33,
    borderColor: "#f7f2fa",
    borderRadius: 12,
    padding: 16,
    gap: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionEyebrow: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.15,
  },
  viewAllText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  storageInnerCard: {
    backgroundColor: "#f6f9f7",
    borderRadius: 12,
    padding: 14,
    gap: 12,
  },
  storageTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  storageIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  storageIcon: {
    width: 20,
    height: 20,
  },
  storageTitleCol: {
    flex: 1,
    gap: 2,
  },
  storageItemTitle: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.5,
  },
  storageFacility: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  statusBadge: {
    backgroundColor: "#e1f1e7",
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 5,
  },
  statusText: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  metaGrid: {
    gap: 8,
  },
  metaRow: {
    flexDirection: "row",
    gap: 12,
  },
  metaCell: {
    flex: 1,
    gap: 2,
  },
  metaCellDivider: {
    borderLeftWidth: 1.33,
    borderLeftColor: "#f7f2fa",
    paddingLeft: 12,
  },
  metaLabel: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  metaValue: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.5,
  },
  progressTrack: {
    height: 5,
    borderRadius: 5,
    backgroundColor: Colors.primaryContainer,
    overflow: "hidden",
  },
  progressFill: {
    height: 5,
    width: "62%",
    backgroundColor: Colors.primary,
    borderRadius: 5,
  },
  conditionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  conditionIcon: {
    width: 15,
    height: 15,
  },
  conditionText: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.secondary,
    letterSpacing: 0.5,
  },
  manageButton: {
    width: 184,
    backgroundColor: "#d0efec",
    marginTop: 2,
  },
  manageButtonText: {
    color: Colors.onSecondaryContainer,
  },
  quickHeader: {
    gap: 2,
  },
  quickList: {
    gap: 8,
  },
  quickRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f6f9f7",
    borderRadius: 9,
    padding: 8,
    minHeight: 55,
    gap: 10,
  },
  quickIconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: "#e2f0e7",
    alignItems: "center",
    justifyContent: "center",
  },
  quickTextCol: {
    flex: 1,
    gap: 2,
  },
  quickTitle: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.onPrimaryContainer,
    letterSpacing: 0.5,
  },
  quickSubtitle: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: Colors.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  arrowIcon: {
    width: 17,
    height: 17,
  },
});