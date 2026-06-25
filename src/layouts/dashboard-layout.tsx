import { AppSidebar } from "@/components/dashboard/app-sidebar";
import DashboardNav from "@/components/dashboard/dashboard-nav";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
    return (
        <SidebarProvider>
            <div className="flex h-screen w-full">
                <AppSidebar />
                <main className="flex flex-col flex-1 overflow-auto">
                    <DashboardNav />
                    <div className="p-4 flex-1">
                        <Outlet />
                    </div>
                </main>
            </div>
        </SidebarProvider>
    );
}
