import Image from "next/image";
import Link from "next/link";
import { mockCities } from "@/lib/mockup/data";

/* Bento spans — featured 2×2 tile, three 1×1 tiles, CTA tile completes the 4×2 grid */
const SPANS = [
    "col-span-2 lg:row-span-2", // featured — big square
    "lg:col-span-1",
    "lg:col-span-1",
    "lg:col-span-1",
];

export function PopularCities() {
    const cities = mockCities.slice(0, 4);

    return (
        <section className="py-16 lg:py-24 bg-secondary/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-end justify-between gap-6 mb-10">
                    <div>
                        <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Explore by city</p>
                        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Open in 12 countries</h2>
                    </div>
                    <Link
                        href="/venues"
                        className="hidden sm:inline-flex text-sm font-semibold text-foreground border border-border rounded-full px-5 py-2.5 hover:bg-accent hover:text-accent-foreground hover:border-primary/40 transition-colors shrink-0 bg-card"
                    >
                        Browse all cities →
                    </Link>
                </div>

                {/* Bento grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 lg:auto-rows-[220px]">
                    {cities.map((city, i) => (
                        <Link
                            key={city.name}
                            href={`/venues?city=${city.name}`}
                            className={`relative group overflow-hidden rounded-3xl min-h-[150px] ${SPANS[i]}`}
                        >
                            <Image
                                src={city.image_url}
                                alt={city.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes={i === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-transparent" />
                            <div className={`absolute left-4 right-4 ${i === 0 ? "bottom-5" : "bottom-3.5"}`}>
                                <p className={`text-white font-display font-semibold ${i === 0 ? "text-2xl" : "text-base"}`}>{city.name}</p>
                                <p className="text-white/75 text-xs mt-0.5">
                                    {city.venue_count} venues · {city.country}
                                </p>
                            </div>
                        </Link>
                    ))}

                    {/* CTA tile completes the bento */}
                    <Link
                        href="/venues"
                        className="relative col-span-1 min-h-[150px] rounded-3xl bg-primary text-primary-foreground p-6 flex flex-col justify-between group overflow-hidden"
                    >
                        <div aria-hidden className="absolute -right-8 -top-8 size-32 rounded-full bg-primary-foreground/10" />
                        <div aria-hidden className="absolute -right-2 -bottom-10 size-28 rounded-full bg-primary-foreground/10" />
                        <p className="font-display text-xl font-semibold leading-snug relative">
                            Your city is
                            <br />
                            next on the map
                        </p>
                        <span className="text-sm font-semibold inline-flex items-center gap-2 relative">
                            See every destination
                            <span className="transition-transform group-hover:translate-x-1">→</span>
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
