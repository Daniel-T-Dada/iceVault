



import AttendantBookingDetails from "@/components/dashboards/attendant/bookings/AttendantBookingDetails";
import type { BookingStatus } from "@/components/dashboards/attendant/bookings/types";
import FarmerColdRoomDetails from "@/components/dashboards/farmer/bookings/FarmerColdRoomDetails";
import { useAuth } from "@/contexts/AuthContext";
import { useLocalSearchParams } from "expo-router";

const DetailsScreen = () => {
    const { user } = useAuth();
    const { id, status } = useLocalSearchParams<{
        id?: string;
        status?: BookingStatus;
    }>();

    if (user?.role === "attendant") {
        return <AttendantBookingDetails
            bookingId={id}
            statusOverride={status}
        />;
    }

    return <FarmerColdRoomDetails coldRoomId={id} />;
};

export default DetailsScreen;