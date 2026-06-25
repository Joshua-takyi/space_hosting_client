import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";

const LINKS = {
    Company: [
        { label: "About us", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Blog", href: "/blog" },
        { label: "Press", href: "/press" },
    ],
    Explore: [
        { label: "Browse venues", href: "/venues" },
        { label: "Popular cities", href: "/venues?sort=city" },
        { label: "Event types", href: "/venues?sort=category" },
        { label: "Become a host", href: "/become-host" },
    ],
    Support: [
        { label: "Help centre", href: "/help" },
        { label: "Contact us", href: "/contact" },
        { label: "Safety", href: "/safety" },
        { label: "Cancellation policy", href: "/cancellation" },
    ],
    Legal: [
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms of service", href: "/terms" },
        { label: "Cookie policy", href: "/cookies" },
        { label: "Sitemap", href: "/sitemap" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-ink text-background relative overflow-hidden">
            <div aria-hidden className="absolute -top-40 right-0 size-96 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
                {/* Big open statement */}
                {/*         <div className="pb-12">
                    <p className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight max-w-2xl">
                        The right space is <span className="text-primary">open</span> and waiting.
                    </p>
                </div */}

                <Separator className="bg-background/10" />

                {/* Top grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 pt-12">
                    {/* Brand */}
                    <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col gap-4">
                        <div className="flex items-center gap-2.5">
                            <div className="size-9 rounded-2xl bg-primary flex items-center justify-center">
                                <span className="text-primary-foreground text-base font-bold">S</span>
                            </div>
                            <span className="font-display text-lg font-semibold">spacebook</span>
                        </div>
                        <p className="text-background/60 text-sm leading-relaxed max-w-xs">
                            Africa&apos;s premier platform for discovering and booking unique event spaces.
                        </p>
                        {/* Social icons */}
                        <div className="flex gap-3 mt-1">
                            {["𝕏", "in", "f", "ig"].map((icon) => (
                                <button
                                    key={icon}
                                    className="size-9 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center text-xs font-bold text-background/70"
                                    type="button"
                                >
                                    {icon}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(LINKS).map(([category, links]) => (
                        <div key={category} className="flex flex-col gap-3">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-background/45">{category}</p>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link to={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <Separator className="my-8 bg-background/10" />

                {/* Bottom row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-background/50 text-xs">
                    <p>© {new Date().getFullYear()} SpaceBook Technologies. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <span>🇬🇭 Ghana</span>
                        <span>·</span>
                        <span>English</span>
                        <span>·</span>
                        <span>GHS</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
