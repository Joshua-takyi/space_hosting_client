import { useState, useEffect, useCallback } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, Image01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import Wrapper from "@/components/wrapper";

interface VenueGalleryProps {
    thumbnail_url?: string;
    image_urls: string[];
    name: string;
}

export function VenueGallery({ thumbnail_url, image_urls, name }: VenueGalleryProps) {
    const images = [thumbnail_url, ...image_urls].filter(Boolean) as string[];

    const [galleryOpen, setGalleryOpen] = useState(false);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const openGallery = () => setGalleryOpen(true);

    const openLightbox = (index: number) => {
        setActiveIndex(index);
        setLightboxOpen(true);
    };

    const prev = useCallback(() => setActiveIndex((i) => (i - 1 + images.length) % images.length), [images.length]);
    const next = useCallback(() => setActiveIndex((i) => (i + 1) % images.length), [images.length]);

    // Keyboard nav in lightbox
    useEffect(() => {
        if (!lightboxOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [lightboxOpen, prev, next]);

    if (images.length === 0) {
        return (
            <div className="w-full h-[420px] rounded-3xl bg-secondary flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <HugeiconsIcon icon={Image01Icon} size={28} strokeWidth={1.5} />
                <span className="text-sm">No images available</span>
            </div>
        );
    }

    const [main] = images;
    const gridImages = images.slice(0, 5);
    const rightImages = gridImages.slice(1);

    return (
        <>
            {/* ── Hero ────────────────────────────────────────────── */}
            <section>
                {/* Mobile — single hero */}
                <button onClick={openGallery} className="md:hidden relative w-full h-[300px] rounded-3xl overflow-hidden bg-muted block text-left">
                    <img src={main} alt={name} loading="lazy" className="w-full h-full object-cover" sizes="calc(100vw - 2rem)" />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5 bg-background/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3.5 py-2 rounded-full">
                        <HugeiconsIcon icon={Image01Icon} size={13} />
                        {images.length} photos
                    </span>
                </button>

                {/* Desktop — classic 1+4 grid in a single clipped block */}
                <div className="hidden md:block relative rounded-3xl overflow-hidden">
                    {images.length === 1 ? (
                        <button onClick={openGallery} className="relative w-full h-[460px] bg-muted group block">
                            <img
                                src={main}
                                alt={name}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700"
                                sizes="min(calc(100vw - 3rem), 1280px)"
                            />
                        </button>
                    ) : (
                        <div className="grid grid-cols-4 grid-rows-2 gap-0.5 h-[460px] bg-background">
                            {/* Main */}
                            <button onClick={openGallery} className="relative col-span-2 row-span-2 overflow-hidden bg-muted group">
                                <img
                                    src={main}
                                    alt={name}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-700"
                                    sizes="50vw"
                                />
                            </button>

                            {/* Right 2×2 */}
                            {rightImages.map((src, i) => {
                                const isLast = i === rightImages.length - 1;
                                const remaining = images.length - 5;
                                const showMore = isLast && remaining > 0;
                                return (
                                    <button key={src} onClick={openGallery} className="relative overflow-hidden bg-muted group">
                                        <img
                                            src={src}
                                            alt={`${name} — photo ${i + 2}`}
                                            loading="lazy"
                                            className={cn(
                                                "w-full h-full object-cover transition-transform duration-700",
                                                showMore && "brightness-[0.45]",
                                            )}
                                            sizes="25vw"
                                        />
                                        {showMore && (
                                            <span className="absolute inset-0 flex flex-col items-center justify-center gap-0.5 text-white pointer-events-none">
                                                <span className="font-display text-2xl font-semibold">+{remaining}</span>
                                                <span className="text-xs text-white/80">more photos</span>
                                            </span>
                                        )}
                                    </button>
                                );
                            })}

                            {/* Fill empty cells when fewer than 5 photos */}
                            {Array.from({ length: Math.max(0, 4 - rightImages.length) }).map((_, i) => (
                                <div key={`ph-${i}`} className="bg-muted" />
                            ))}
                        </div>
                    )}

                    {/* View gallery button */}
                    <button
                        onClick={openGallery}
                        className="absolute bottom-4 left-4 flex items-center gap-2 bg-background/90 hover:bg-background backdrop-blur-sm text-foreground text-xs font-semibold px-4 py-2.5 rounded-full shadow-sm transition-colors"
                    >
                        <HugeiconsIcon icon={Image01Icon} size={14} />
                        View all {images.length} photos
                    </button>
                </div>
            </section>

            {/* ── Gallery overlay ──────────────────────────────────── */}
            <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
                <DialogContent
                    aria-describedby={undefined}
                    className="top-0 left-0 translate-x-0 translate-y-0 max-w-none sm:max-w-none w-screen h-screen max-h-screen rounded-none p-0 gap-0 bg-background border-none ring-0"
                    showCloseButton={false}
                >
                    <DialogTitle className="sr-only">{name} — all photos</DialogTitle>

                    <div className="flex flex-col w-screen h-screen">
                        {/* Header */}
                        <div className="border-b border-border bg-background/90 backdrop-blur-md shrink-0">
                            <Wrapper className="flex items-center justify-between py-4">
                                <div className="min-w-0">
                                    <p className="font-display text-lg font-semibold truncate">{name}</p>
                                    <p className="text-muted-foreground text-xs mt-0.5">{images.length} photos</p>
                                </div>
                                <button
                                    onClick={() => setGalleryOpen(false)}
                                    className="size-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
                                    aria-label="Close"
                                >
                                    <HugeiconsIcon icon={Cancel01Icon} size={16} />
                                </button>
                            </Wrapper>
                        </div>

                        {/* Photo grid */}
                        <div className="flex-1 overflow-y-auto py-4 sm:py-6">
                            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                                <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5">
                                    {images.map((src, i) => {
                                        const isFull = i % 3 === 0;
                                        return (
                                            <button
                                                key={i}
                                                onClick={() => openLightbox(i)}
                                                className={cn(
                                                    "relative overflow-hidden rounded-xl sm:rounded-2xl bg-muted group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                                                    isFull ? "col-span-2 aspect-video" : "aspect-4/3",
                                                )}
                                            >
                                                <img
                                                    src={src}
                                                    alt={`${name} — photo ${i + 1}`}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover"
                                                    sizes={isFull ? "(max-width: 640px) 100vw, 768px" : "(max-width: 640px) 50vw, 384px"}
                                                />
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                                                <span className="absolute bottom-2 left-2 text-white text-[11px] font-medium tabular-nums px-2 py-1 rounded-full bg-black/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {i + 1} / {images.length}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* ── Lightbox ─────────────────────────────────────────── */}
            <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
                <DialogContent
                    aria-describedby={undefined}
                    className="top-0 left-0 translate-x-0 translate-y-0 max-w-none sm:max-w-none w-screen h-screen max-h-screen rounded-none p-0 gap-0 bg-black border-none ring-0"
                    showCloseButton={false}
                >
                    <DialogTitle className="sr-only">
                        {name} — photo {activeIndex + 1}
                    </DialogTitle>

                    <div className="flex flex-col w-screen h-screen">
                        {/* Header */}
                        <div className="flex items-center justify-between px-5 py-3.5 shrink-0">
                            <button
                                onClick={() => setLightboxOpen(false)}
                                className="flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium px-3 py-2 rounded-full hover:bg-white/10 transition-colors"
                            >
                                <HugeiconsIcon icon={ArrowLeft01Icon} size={15} />
                                Gallery
                            </button>
                            <span className="text-white/60 text-sm tabular-nums font-medium">
                                {activeIndex + 1} <span className="text-white/30">/ {images.length}</span>
                            </span>
                            <button
                                onClick={() => {
                                    setLightboxOpen(false);
                                    setGalleryOpen(false);
                                }}
                                className="size-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                                aria-label="Close"
                            >
                                <HugeiconsIcon icon={Cancel01Icon} size={15} />
                            </button>
                        </div>

                        {/* Image */}
                        <div className="flex-1 relative min-h-0 px-4 sm:px-16 pb-6">
                            <div key={activeIndex} className="relative w-full h-full animate-in fade-in duration-300">
                                <img
                                    src={images[activeIndex]}
                                    alt={`${name} — photo ${activeIndex + 1}`}
                                    loading="lazy"
                                    className="w-full h-full object-contain"
                                    sizes="100vw"
                                />
                            </div>

                            {/* Chevrons */}
                            {images.length > 1 && (
                                <>
                                    <button
                                        onClick={prev}
                                        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 size-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-105"
                                        aria-label="Previous photo"
                                    >
                                        <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
                                    </button>
                                    <button
                                        onClick={next}
                                        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 size-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-105"
                                        aria-label="Next photo"
                                    >
                                        <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
