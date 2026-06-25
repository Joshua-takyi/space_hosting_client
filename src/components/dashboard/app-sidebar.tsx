import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { useLogout } from "@/hooks";
import { useAuthStore } from "@/store";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import {
    Home01Icon,
    Tag01Icon,
    CheckmarkSquare01Icon,
    Building01Icon,
    UserGroupIcon,
    Calendar03Icon,
    Wallet01Icon,
    StarIcon,
    Activity01Icon,
    Alert02Icon,
    Home02Icon,
    Logout,
    MegaphoneIcon,
} from "@hugeicons/core-free-icons";

interface DashboardNavItem {
    href: string;
    // role:string;
    label: string;
    icon: any;
    exact?: boolean;
}

const PLATFORM_NAV: DashboardNavItem[] = [
    { href: "/admin", label: "Overview", icon: Home01Icon, exact: true },
    { href: "/admin/venues", label: "Venues", icon: Building01Icon },
    { href: "/admin/users", label: "Users", icon: UserGroupIcon },
    { href: "/admin/bookings", label: "Bookings", icon: Calendar03Icon },
    { href: "/admin/payouts", label: "Payouts", icon: Wallet01Icon },
    { href: "/admin/reviews", label: "Reviews", icon: StarIcon },
    { href: "/admin/reports", label: "Reports", icon: Alert02Icon },
    { href: "/admin/logs", label: "Activity logs", icon: Activity01Icon },
    { href: "/admin/promotions", label: "Promotions", icon: MegaphoneIcon },
    { href: "/admin/promo-codes", label: "Promo Codes", icon: Tag01Icon },
];

const CATALOG_NAV: DashboardNavItem[] = [
    { href: "/admin/categories", label: "Categories", icon: Tag01Icon },
    { href: "/admin/amenities", label: "Amenities", icon: CheckmarkSquare01Icon },
];

export function AppSidebar() {
    const { mutate, isPending } = useLogout();
    const clearSession = useAuthStore((s) => s.clearAuth);
    const [logoutOpen, setLogoutOpen] = useState(false);

    const navigate = useNavigate();
    return (
        <>
            <Sidebar collapsible="icon">
                <SidebarHeader />
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton>
                                    <HugeiconsIcon icon={Home02Icon} />
                                    Home
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                    <SidebarGroup />
                </SidebarContent>
                <SidebarFooter>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                className="bg-destructive hover:bg-destructive/90 flex gap-5 items-center"
                                onClick={() => setLogoutOpen(true)}
                                disabled={isPending}
                            >
                                <HugeiconsIcon icon={Logout} />
                                Logout
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>

            <ConfirmDialog
                open={logoutOpen}
                onOpenChange={setLogoutOpen}
                title="Log out?"
                description="You will be signed out of your account."
                confirmLabel={isPending ? "Logging out…" : "Logout"}
                variant="destructive"
                onConfirm={() =>
                    mutate(undefined, {
                        onSuccess: () => {
                            clearSession();
                            navigate("/");
                            toast.success("Logged out successfully");
                        },
                        onError: (e) => toast.error(e.message),
                    })
                }
            />
        </>
    );
}
