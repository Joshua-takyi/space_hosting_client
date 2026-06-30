import { useParams } from "react-router-dom";
export default function AdminBookingsView() {
    const { id } = useParams();
    return (
        <main>
            <p>bookings view {id}</p>
        </main>
    );
}
