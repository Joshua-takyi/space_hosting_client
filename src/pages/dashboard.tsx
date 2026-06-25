import { useAuthStore } from "@/store";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const user = useAuthStore((s) => s.user);
    const navigate = useNavigate();

    if (!["admin", "host"].includes(user.role)) {
        navigate("/");
        return null;
    }

    switch (user.role) {
        case "admin":
            return <div> this is an admins route</div>;
        case "host":
            return <div> this is hosts page</div>;
        case "user":
        default:
            navigate("/");
            return null;
    }
}
