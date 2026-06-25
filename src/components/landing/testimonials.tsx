const TESTIMONIALS = [
    {
        name: "Abena Mensah",
        role: "Event Planner · Accra",
        initials: "AM",
        rating: 5,
        body: "SpaceBook saved me weeks of venue hunting. Found a stunning rooftop for our product launch in under 10 minutes. The instant booking is a game-changer.",
        tone: "bg-card border border-border",
        avatar: "bg-primary text-primary-foreground",
    },
    {
        name: "Kofi Adjei",
        role: "Groom · Kumasi",
        initials: "KA",
        rating: 5,
        body: "We booked our wedding venue entirely online. The photos were accurate, the host was responsive, and everything was exactly as described. Highly recommend.",
        tone: "bg-accent",
        avatar: "bg-foreground text-background",
    },
    {
        name: "Fatima Bello",
        role: "HR Manager · Lagos",
        initials: "FB",
        rating: 5,
        body: "Our team offsite needed a large training room with great AV. SpaceBook had options in our budget within minutes. Booking was seamless and completely transparent.",
        tone: "bg-sand",
        avatar: "bg-sand-foreground text-background",
    },
];

export function Testimonials() {
    return (
        <section className="py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-xl mx-auto mb-12">
                    <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Trusted by thousands</p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Stories from open doors</h2>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {TESTIMONIALS.map((t) => (
                        <figure key={t.name} className={`rounded-3xl p-8 flex flex-col gap-6 ${t.tone}`}>
                            {/* Stars */}
                            <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <span key={i} className="text-amber-500 text-sm leading-none">
                                        ★
                                    </span>
                                ))}
                            </div>

                            {/* Quote */}
                            <blockquote className="font-display text-lg leading-relaxed text-foreground/90 flex-1">
                                &ldquo;{t.body}&rdquo;
                            </blockquote>

                            {/* Author */}
                            <figcaption className="flex items-center gap-3">
                                <div className={`size-11 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${t.avatar}`}>
                                    {t.initials}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold leading-tight">{t.name}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
