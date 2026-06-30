import { useDashboardThemeStore } from "@/store";
import { SidebarTrigger } from "../ui/sidebar";
import { Switch } from "../ui/switch";
import { HugeiconsIcon } from "@hugeicons/react";
import { Moon, Moon02Icon, Sun } from "@hugeicons/core-free-icons";
import { Link } from "react-router-dom";

export default function DashboardNav() {
    const toggle = useDashboardThemeStore();
    return (
        <div className=" w-full p-4 sticky top-0 border-b bg-background">
            <div className="flex items-center justify-between">
                <SidebarTrigger />
                <section className="flex items-center gap-5">
                    <div className="flex items-center gap-2 ">
                        <HugeiconsIcon icon={Sun} size={20} />
                        <Switch className="cursor-pointer" onClick={() => toggle.toggle()} checked={toggle.theme === "dark"} />
                        <HugeiconsIcon icon={Moon02Icon} size={20} />
                    </div>
                    <Link to={"/"} className="underline underline-offset-2 text-xs">
                        view site
                    </Link>
                </section>
            </div>
        </div>
    );
}
