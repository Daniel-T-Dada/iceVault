


import AttendantBookings from "@/components/dashboards/attendant/AttendantBookings";
import FarmerBookings from "@/components/dashboards/farmer/FarmerBookings";
import OperatorPlaceholderScreen from "@/components/dashboards/operator/OperatorPlaceholderScreen";
import { useAuth } from "@/contexts/AuthContext";

const BookingsTabScreen = () => {
    const { user } = useAuth();

    switch (user?.role) {
        case "attendant":
            return <AttendantBookings />;
        case "operator":
            return (
                <OperatorPlaceholderScreen
                    title="Bookings"
                    subtitle="Facility booking requests, approvals, and schedules will appear here."
                />
            );
        case "farmer":
        default:
            return <FarmerBookings />;
    }
};

export default BookingsTabScreen;

