


import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { BookingRecord } from "../bookings/types";

interface VerifiedBookingBannerProps {
  booking: BookingRecord;
}

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const VerifiedBookingBanner = ({ booking }: VerifiedBookingBannerProps) => {
  const initials = getInitials(booking.farmerName);

  return (
    <View style={styles.banner}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>

      <View style={styles.infoBlock}>
        <Text style={styles.eyebrow}>VERIFIED BOOKING</Text>
        <Text style={styles.title} numberOfLines={1}>
          {booking.bookingCode} · {booking.farmerName}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {booking.produce} · Expected {booking.expectedDate},{" "}
          {booking.expectedTime}
        </Text>
      </View>

      <Ionicons
        name="checkmark-circle-outline"
        size={22}
        color={Colors.primary}
      />
    </View>
  );
};

export default VerifiedBookingBanner;

const styles = StyleSheet.create({
  banner: {
    backgroundColor: "#f0fdf4",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#bbf7d0",
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#dcfce7",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.primary,
  },
  infoBlock: {
    flex: 1,
    gap: 2,
  },
  eyebrow: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "700",
    color: Colors.primary,
    letterSpacing: 0.6,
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