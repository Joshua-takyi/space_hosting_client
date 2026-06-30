import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/auth-store";

interface RoleGuardProps {
    allowed: string[];
    redirectTo?: string;
}

export function RoleGuard({ allowed, redirectTo = "/login" }: RoleGuardProps) {
    const user = useAuthStore((s) => s.user);

    // Not logged in at all
    if (!user) return <Navigate to="/login" replace />;

    // Logged in but wrong role
    if (!allowed.includes(user.role)) return <Navigate to={redirectTo} replace />;

    return <Outlet />;
}
