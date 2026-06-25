import { HugeiconsIcon } from "@hugeicons/react";
import {
    Grid02Icon,
    Calendar03Icon,
    FavouriteIcon,
    Mail01Icon,
    Settings02Icon,
    Logout03Icon,
    DashboardSquare01Icon,
} from "@hugeicons/core-free-icons";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { UserResponse } from "@/types";
import { Link } from "react-router-dom";

interface UserMenuProps {
    user: UserResponse;
    onLogout: () => void;
}

export function UserMenu({ user, onLogout }: UserMenuProps) {
    const isHost = user.role === "host" || user.role === "admin";

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    className="size-9 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-bold hover:bg-primary/25 transition-colors shrink-0"
                    aria-label="Account menu"
                >
                    {user.full_name?.charAt(0).toUpperCase()}
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64">
                <DropdownMenuLabel className="px-2.5 py-2">
                    <p className="text-sm font-semibold text-foreground truncate">{user.full_name}</p>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">{user.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem asChild>
                        <Link to="/profile">
                            <HugeiconsIcon icon={Grid02Icon} size={16} strokeWidth={1.75} />
                            Overview
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link to="/profile/bookings">
                            <HugeiconsIcon icon={Calendar03Icon} size={16} strokeWidth={1.75} />
                            My bookings
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link to="/profile/favourites">
                            <HugeiconsIcon icon={FavouriteIcon} size={16} strokeWidth={1.75} />
                            Favourites
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link to="/profile/messages">
                            <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.75} />
                            Messages
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link to="/profile/settings">
                            <HugeiconsIcon icon={Settings02Icon} size={16} strokeWidth={1.75} />
                            Account settings
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuGroup>

                {isHost && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link to={user.role === "host" ? "/host" : "/admin"}>
                                <HugeiconsIcon icon={DashboardSquare01Icon} size={16} strokeWidth={1.75} />
                                {user.role === "host" ? "Host dashboard" : "Admin dashboard"}
                            </Link>
                        </DropdownMenuItem>
                    </>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={onLogout}>
                    <HugeiconsIcon icon={Logout03Icon} size={16} strokeWidth={1.75} />
                    Log out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
