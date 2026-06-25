"use client";

import { useState, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AuthDialog } from "@/components/auth/auth-dialog";
import { ErrorBoundary } from "@/components/error-boundary";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { UserMenu } from "@/components/landing/user-menu";
import { useAuthStore } from "@/store/auth-store";
import { useLogout } from "@/hooks/use-auth";
import { Link } from "react-router-dom";

const NAV_LINKS = [
    { label: "Venues", href: "/venues" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "List your space", href: "/become-host" },
];

export function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const [authTab, setAuthTab] = useState<"login" | "register">("login");
    const [scrolled, setScrolled] = useState(false);

    const { user } = useAuthStore();
    const { mutate: logout } = useLogout();
    const isLoggedIn = !!user;
    const isHost = user?.role === "host" || user?.role === "admin";

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    function openAuth(tab: "login" | "register") {
        setAuthTab(tab);
        setAuthOpen(true);
        setMenuOpen(false);
    }

    function handleLogout() {
        logout(); // revokes the refresh token server-side and clears the session
        setMenuOpen(false);
    }

    return (
        <>
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-50 bg-background/80 backdrop-blur-xl transition-shadow duration-300",
                    scrolled
                        ? "border-b border-border shadow-[0_1px_0_0_oklch(0_0_0/0.02),0_8px_24px_-12px_oklch(0_0_0/0.12)]"
                        : "border-b border-transparent",
                )}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
                            <div className="size-9 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-base shadow-sm shadow-primary/30 transition-transform group-hover:rotate-6">
                                S
                            </div>
                            <span className="font-display text-lg font-semibold tracking-tight text-foreground">spacebook</span>
                        </Link>

                        {/* Desktop nav links */}
                        <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
                            {NAV_LINKS.map((item) => (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    className="text-sm font-medium text-muted-foreground hover:text-foreground px-4 py-2 rounded-full hover:bg-muted transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Desktop auth */}
                        <div className="hidden md:flex items-center gap-1.5">
                            {!isHost && (
                                <Link
                                    to="/become-host"
                                    className="text-sm font-medium text-muted-foreground hover:text-foreground px-3.5 py-2 rounded-full hover:bg-muted transition-colors"
                                >
                                    Become a host
                                </Link>
                            )}

                            {isLoggedIn ? (
                                <div className="flex items-center gap-2">
                                    <ErrorBoundary fallback={null}>
                                        <NotificationBell />
                                    </ErrorBoundary>
                                    <UserMenu user={user} onLogout={handleLogout} />
                                </div>
                            ) : (
                                <div className="">
                                    <button
                                        onClick={() => openAuth("login")}
                                        className="text-sm font-medium text-muted-foreground hover:text-foreground px-3.5 py-2 rounded-full hover:bg-muted transition-colors"
                                    >
                                        Log in
                                    </button>
                                    {/* <button
                                        onClick={() => openAuth("register")}
                                        className="text-sm font-semibold px-5 py-2 rounded-full bg-primary hover:bg-primary/90 active:scale-95 text-primary-foreground shadow-sm shadow-primary/30 transition-all"
                                    >
                                        Sign up
                                    </button> */}
                                </div>
                            )}
                        </div>

                        {/* Mobile hamburger */}
                        <button
                            className="md:hidden p-2 rounded-full text-foreground hover:bg-muted transition-colors"
                            onClick={() => setMenuOpen((v) => !v)}
                            aria-label="Toggle menu"
                        >
                            <HugeiconsIcon icon={menuOpen ? Cancel01Icon : Menu01Icon} size={22} />
                        </button>
                    </div>
                </div>

                {/* Mobile drawer — slides down */}
                <div
                    className={cn(
                        "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
                        menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0",
                    )}
                >
                    <div className="bg-background border-t border-border px-4 pb-5 pt-3 flex flex-col gap-1">
                        {/* Nav links */}
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.href}
                                to={item.href}
                                className="text-sm font-medium px-3 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                onClick={() => setMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}

                        {!isHost && (
                            <Link
                                to="/become-host"
                                className="text-sm font-medium px-3 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                onClick={() => setMenuOpen(false)}
                            >
                                Become a host
                            </Link>
                        )}

                        {/* Auth row */}
                        <div className="border-t border-border mt-2 pt-4">
                            {isLoggedIn ? (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between px-1">
                                        <div className="flex items-center gap-3">
                                            <div className="size-9 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-primary-foreground shrink-0">
                                                {user.full_name?.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold leading-none">{user.full_name}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5 capitalize">{user.role}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <ErrorBoundary fallback={null}>
                                                <NotificationBell />
                                            </ErrorBoundary>
                                            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground text-sm">
                                                Log out
                                            </Button>
                                        </div>
                                    </div>
                                    <Link
                                        to="/profile"
                                        className="flex items-center justify-center text-sm font-semibold py-2.5 rounded-full border border-border text-foreground hover:bg-muted transition-colors"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        My account
                                    </Link>
                                </div>
                            ) : (
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" className="flex-1 rounded-full" onClick={() => openAuth("login")}>
                                        Log in
                                    </Button>
                                    <button
                                        onClick={() => openAuth("register")}
                                        className="flex-1 text-sm font-semibold py-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground transition-colors"
                                    >
                                        Sign
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            <AuthDialog isOpen={authOpen} onOpenChange={setAuthOpen} defaultTab={authTab} />
        </>
    );
}
