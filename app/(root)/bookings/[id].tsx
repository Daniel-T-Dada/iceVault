



import AttendantBookingDetails from "@/components/dashboards/attendant/bookings/AttendantBookingDetails";
import FarmerColdRoomDetails from "@/components/dashboards/farmer/bookings/FarmerColdRoomDetails";
import { useAuth } from "@/contexts/AuthContext";
import { useLocalSearchParams } from "expo-router";

const DetailsScreen = () => {
    const { user } = useAuth();
    const { id } = useLocalSearchParams<{ id?: string }>();

    if (user?.role === "attendant") {
        return <AttendantBookingDetails bookingId={id} />;
    }

    return <FarmerColdRoomDetails coldRoomId={id} />;
};

export default DetailsScreen;