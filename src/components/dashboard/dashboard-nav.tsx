import { useDashboardThemeStore } from "@/store";
import { SidebarTrigger } from "../ui/sidebar";
import { Switch } from "../ui/switch";
import { HugeiconsIcon } from "@hugeicons/react";
import { Moon, Sun } from "@hugeicons/core-free-icons";

export default function DashboardNav() {
    const toggle = useDashboardThemeStore();
    return (
        <div className=" w-full p-4 sticky top-0">
            <div className="flex items-center justify-between">
                <div className="flex gap-5 items-center">
                    <SidebarTrigger />
                    <p className="text-xl font-bold">Dashboard</p>
                </div>
                <div className="flex items-center gap-2 ">
                    <HugeiconsIcon icon={Sun} size={20} />
                    <Switch className="cursor-pointer" onClick={() => toggle.toggle()} checked={toggle.theme === "dark"} />
                    <HugeiconsIcon icon={Moon} size={20} />
                </div>
            </div>
        </div>
    );
}
