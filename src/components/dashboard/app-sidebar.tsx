import { ConfirmDialog } from "@/components/confirm-dialog";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useLogout } from "@/hooks";
import { useAuthStore, useDashboardThemeStore } from "@/store";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import type { UserRole } from "@/types";
import {
    Activity01Icon,
    Alert02Icon,
    Building01Icon,
    Calendar03Icon,
    CatalogueIcon,
    Home01Icon,
    Logout,
    MegaphoneIcon,
    StarIcon,
    Tag01Icon,
    UserGroupIcon,
    Wallet01Icon,
} from "@hugeicons/core-free-icons";

interface DashboardNavItem {
    href: string;
    roles: UserRole[];
    label: string;
    icon: any;
}

const PLATFORM_NAV: DashboardNavItem[] = [
    { href: "/dashboard", label: "Overview", icon: Home01Icon, roles: ["admin", "host"] },
    { href: "/my-venues", label: "My Venues", icon: Building01Icon, roles: ["host"] },
    { href: "/venues", label: "Venues", icon: Building01Icon, roles: ["admin"] },
    { href: "/my-bookings", label: "My Bookings", icon: Calendar03Icon, roles: ["host"] },
    { href: "/bookings", label: "Bookings", icon: Calendar03Icon, roles: ["admin"] },
    { href: "/payouts", label: "Payouts", icon: Wallet01Icon, roles: ["admin", "host"] },
    { href: "/my-reviews", label: "My Reviews", icon: StarIcon, roles: ["host"] },
    { href: "/reviews", label: "Reviews", icon: StarIcon, roles: ["admin"] },
    { href: "/reports", label: "Reports", icon: Alert02Icon, roles: ["admin"] },
    { href: "/promotions", label: "Promotions", icon: MegaphoneIcon, roles: ["admin"] },
    { href: "/promo-codes", label: "Promo Codes", icon: Tag01Icon, roles: ["admin"] },
];

const FOOTER_NAV: DashboardNavItem[] = [
    { href: "/users", label: "Users", icon: UserGroupIcon, roles: ["admin"] },
    { href: "/audit-logs", label: "Activity logs", icon: Activity01Icon, roles: ["admin"] },
    { href: "/attributes", label: "Attributes", roles: ["admin"], icon: CatalogueIcon },
];

export function AppSidebar() {
    const { mutate, isPending } = useLogout();
    const user = useAuthStore((s) => s.user);
    const visibleNavItems = PLATFORM_NAV.filter((item) => item.roles.includes(user?.role));
    const [logoutOpen, setLogoutOpen] = useState(false);
    const visibleFooterNavs = FOOTER_NAV.filter((item) => item.roles.includes(user?.role));
    const navigate = useNavigate();
    return (
        <>
            <Sidebar collapsible="icon" variant="sidebar">
                <SidebarHeader />
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarMenu>
                            {visibleNavItems.map((item) => (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton tooltip={item.label} className="flex gap-5 items-center" onClick={() => navigate(item.href)}>
                                        <HugeiconsIcon icon={item.icon} />
                                        {item.label}
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                    <SidebarGroup />
                </SidebarContent>
                <SidebarFooter>
                    <SidebarMenu>
                        {visibleFooterNavs.map((item) => (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton tooltip={item.label} className="flex gap-5 items-center" onClick={() => navigate(item.href)}>
                                    <HugeiconsIcon icon={item.icon} />
                                    {item.label}
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                tooltip="Logout"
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
