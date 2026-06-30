import Wrapper from "../wrapper";

const STEPS = [
    {
        step: "01",
        title: "Search & discover",
        description: "Browse hundreds of verified venues by location, capacity, and occasion. Filters help you find exactly what you need.",
        tone: "bg-card border border-border",
    },
    {
        step: "02",
        title: "Book instantly",
        description: "Check real-time availability and secure your space in minutes — no lengthy back-and-forth.",
        tone: "bg-sand text-sand-foreground",
    },
    {
        step: "03",
        title: "Host your event",
        description: "Show up and make memories. Our team is on standby to keep everything running smoothly.",
        tone: "bg-sky-soft",
    },
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-16 lg:py-24">
            <Wrapper className=" px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-xl mb-12">
                    <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Simple as 1 · 2 · 3</p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">How SpaceBook works</h2>
                    <p className="mt-3 text-muted-foreground text-base leading-relaxed">
                        From discovery to event day — the entire process is seamless, transparent and stress-free.
                    </p>
                </div>

                {/* Bento grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[230px]">
                    {/* Image tile */}
                    <div className="relative md:col-span-2 md:row-span-2 min-h-[280px] rounded-3xl overflow-hidden group">
                        <img
                            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80"
                            alt="Friends gathered at a beautifully set event table"
                            loading="lazy"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6">
                            <p className="font-display text-2xl text-white font-semibold leading-snug">
                                Every great event
                                <br />
                                starts with the right room.
                            </p>
                            <p className="text-white/75 text-sm mt-2">50,000+ events hosted and counting</p>
                        </div>
                    </div>

                    {/* Step 1 — wide */}
                    <div className={`md:col-span-2 rounded-3xl p-7 flex flex-col justify-between gap-4 ${STEPS[0].tone}`}>
                        <span className="font-display text-4xl font-semibold text-primary/90">{STEPS[0].step}</span>
                        <div>
                            <h3 className="font-semibold text-lg tracking-tight mb-1.5">{STEPS[0].title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">{STEPS[0].description}</p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className={`rounded-3xl p-7 flex flex-col justify-between gap-4 ${STEPS[1].tone}`}>
                        <span className="font-display text-4xl font-semibold opacity-80">{STEPS[1].step}</span>
                        <div>
                            <h3 className="font-semibold text-lg tracking-tight mb-1.5">{STEPS[1].title}</h3>
                            <p className="text-sm leading-relaxed opacity-80">{STEPS[1].description}</p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className={`rounded-3xl p-7 flex flex-col justify-between gap-4 text-foreground ${STEPS[2].tone}`}>
                        <span className="font-display text-4xl font-semibold text-foreground/70">{STEPS[2].step}</span>
                        <div>
                            <h3 className="font-semibold text-lg tracking-tight mb-1.5">{STEPS[2].title}</h3>
                            <p className="text-sm text-foreground/70 leading-relaxed">{STEPS[2].description}</p>
                        </div>
                    </div>
                </div>
            </Wrapper>
        </section>
    );
}
