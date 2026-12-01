


import AttendantBookings from "@/components/dashboards/attendant/AttendantBookings";
import FarmerBookings from "@/components/dashboards/farmer/FarmerBookings";
import { useAuth } from "@/contexts/AuthContext";


const BookingsScreen = () => {
    const { user } = useAuth();

    if (user?.role === "attendant") {
        return <AttendantBookings />;
    }

    return <FarmerBookings />;
};

export default BookingsScreen;

