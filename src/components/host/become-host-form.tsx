"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, ArrowRight01Icon, ArrowLeft01Icon } from "@hugeicons/core-free-icons";

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { AuthDialog } from "@/components/auth/auth-dialog";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useBecomeHost } from "@/hooks/use-bookings";
import { useUpdateProfile } from "@/hooks/use-user";
import { becomeHostSchema, type BecomeHostFormValues, venueTypes, venueTypeLabels } from "@/lib/validators/host";
import type { UserRole } from "@/types";

const STEPS = [
    {
        title: "About you",
        description: "Tell us who's hosting",
        fields: ["host_type", "business_name", "phone"] as const,
        image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Host welcoming guests",
        quote: "“Listing took me an afternoon. The first booking came three days later.”",
        author: "Nana A. · Host in Accra",
    },
    {
        title: "Your space",
        description: "What will you list?",
        fields: ["venue_types", "listing_count"] as const,
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Bright modern interior space",
        quote: "“Our meeting rooms used to sit empty on weekends. Now they pay the rent.”",
        author: "Kwame O. · Host in Kumasi",
    },
    {
        title: "Location & story",
        description: "Where guests will find you",
        fields: ["city", "country", "bio"] as const,
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Garden venue set for an evening event",
        quote: "“Guests book because of the story, not just the photos. Make it yours.”",
        author: "SpaceBook host team",
    },
];

export function BecomeHostForm() {
    const router = useRouter();
    const user = useAuthStore((s) => s.user);
    const [step, setStep] = useState(0);
    const [authOpen, setAuthOpen] = useState(false);

    const { mutate: becomeHost, isPending: isBecomingHost } = useBecomeHost();
    const { mutate: updateProfile, isPending: isUpdatingProfile } = useUpdateProfile();
    const isPending = isBecomingHost || isUpdatingProfile;

    const form = useForm<BecomeHostFormValues>({
        resolver: zodResolver(becomeHostSchema),
        defaultValues: {
            host_type: undefined,
            business_name: "",
            phone: "",
            city: "",
            country: "Ghana",
            venue_types: [],
            listing_count: undefined,
            bio: "",
        },
    });

    const hostType = form.watch("host_type");
    const bio = form.watch("bio") ?? "";
    const bioLen = bio.length;
    const isLast = step === STEPS.length - 1;

    async function handleNext() {
        if (!user) {
            setAuthOpen(true);
            return;
        }
        const valid = await form.trigger([...STEPS[step].fields]);
        if (valid) setStep((s) => Math.min(s + 1, STEPS.length - 1));
    }

    function onSubmit(values: BecomeHostFormValues) {
        if (!user) {
            setAuthOpen(true);
            return;
        }

        becomeHost(undefined, {
            onSuccess: (res) => {
                // Sync the new role into the auth store so guards see "host" immediately
                const { token, setAuth } = useAuthStore.getState();
                if (user && token) {
                    setAuth({ ...user, role: res.role as UserRole }, token);
                }

                // Persist phone + bio to the user profile
                const profilePatch: { phone?: string; bio?: string } = {};
                if (values.phone) profilePatch.phone = values.phone;
                if (values.bio) profilePatch.bio = values.bio;

                if (Object.keys(profilePatch).length > 0) {
                    updateProfile(profilePatch, {
                        onSuccess: () => {
                            toast.success("Welcome aboard — you’re now a host!");
                            router.push("/host");
                        },
                        onError: () => {
                            // Profile save failed but role was promoted — still redirect
                            toast.success("Welcome aboard — you’re now a host!");
                            router.push("/host");
                        },
                    });
                } else {
                    toast.success("Welcome aboard — you’re now a host!");
                    router.push("/host");
                }
            },
            onError: (err) => toast.error(err.message),
        });
    }

    if (user?.role === "host" || user?.role === "admin") {
        return (
            <div className="rounded-3xl border border-border bg-card p-10 text-center max-w-xl mx-auto">
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <HugeiconsIcon icon={Tick02Icon} size={26} className="text-primary" />
                </div>
                <p className="text-2xl font-semibold tracking-tight">You&apos;re already a host</p>
                <p className="text-muted-foreground text-sm mt-2 max-w-xs mx-auto">
                    Head to your dashboard to manage listings and bookings.
                </p>
                <Button asChild className="mt-6 rounded-full px-7 active:scale-[0.97] transition-[transform] duration-150">
                    <Link href="/host">Go to host dashboard</Link>
                </Button>
            </div>
        );
    }

    return (
        <>
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] rounded-3xl overflow-hidden border border-border bg-card shadow-sm">
                {/* Left: step imagery */}
                <div className="relative hidden lg:block min-h-[580px]">
                    {STEPS.map((s, i) => (
                        <Image
                            key={s.image}
                            src={s.image}
                            alt={s.imageAlt}
                            fill
                            className={cn(
                                "object-cover transition-opacity duration-500",
                                i === step ? "opacity-100" : "opacity-0",
                            )}
                            sizes="(max-width: 1024px) 0vw, 40vw"
                            priority={i === 0}
                        />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                    {/* Step counter pill */}
                    <div className="absolute top-6 left-6">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full">
                            Step {step + 1} of {STEPS.length}
                        </span>
                    </div>

                    <div className="absolute bottom-8 left-8 right-8 space-y-2">
                        {STEPS.map((s, i) => (
                            <div
                                key={s.quote}
                                className={cn(
                                    "transition-all duration-500",
                                    i === step ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 absolute",
                                )}
                            >
                                <p className="text-xl text-white font-medium leading-snug">{s.quote}</p>
                                <p className="text-white/60 text-sm mt-2.5">{s.author}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: form */}
                <div className="p-6 sm:p-10 flex flex-col">
                    {/* Step progress */}
                    <div className="flex items-start gap-2 mb-8">
                        {STEPS.map((s, i) => (
                            <div key={s.title} className="flex-1">
                                <div
                                    className={cn(
                                        "h-1 rounded-full transition-colors duration-300 ease-out",
                                        i < step
                                            ? "bg-primary"
                                            : i === step
                                              ? "bg-primary"
                                              : "bg-border",
                                    )}
                                />
                                <p
                                    className={cn(
                                        "text-[11px] font-semibold mt-2 uppercase tracking-wide transition-colors duration-200",
                                        i === step ? "text-foreground" : "text-muted-foreground/50",
                                    )}
                                >
                                    {i + 1}. {s.title}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Step heading */}
                    <div key={`heading-${step}`} className="mb-7 animate-in fade-in slide-in-from-bottom-1 duration-200">
                        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{STEPS[step].title}</h2>
                        <p className="text-muted-foreground text-sm mt-1">{STEPS[step].description}</p>
                    </div>

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-1">
                            {/* Step content — keyed so it animates on step change */}
                            <div
                                key={`step-${step}`}
                                className="space-y-5 flex-1 animate-in fade-in slide-in-from-bottom-2 duration-200"
                            >
                                {/* ── Step 1: About you ── */}
                                {step === 0 && (
                                    <>
                                        <FormField
                                            control={form.control}
                                            name="host_type"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Are you hosting as…</FormLabel>
                                                    <FormControl>
                                                        <RadioGroup
                                                            onValueChange={field.onChange}
                                                            value={field.value}
                                                            className="grid grid-cols-2 gap-3 pt-1"
                                                        >
                                                            {[
                                                                { value: "individual", label: "An Individual", sub: "Personal spaces" },
                                                                { value: "business", label: "A Business", sub: "Company or brand" },
                                                            ].map((opt) => (
                                                                <label
                                                                    key={opt.value}
                                                                    htmlFor={opt.value}
                                                                    className={cn(
                                                                        "flex items-start gap-3 rounded-2xl border p-4 cursor-pointer transition-colors duration-150",
                                                                        field.value === opt.value
                                                                            ? "border-primary bg-primary/5"
                                                                            : "border-border hover:bg-muted/40",
                                                                    )}
                                                                >
                                                                    <RadioGroupItem value={opt.value} id={opt.value} className="mt-0.5 shrink-0" />
                                                                    <div>
                                                                        <p className="text-sm font-semibold leading-none">{opt.label}</p>
                                                                        <p className="text-xs text-muted-foreground mt-1.5">{opt.sub}</p>
                                                                    </div>
                                                                </label>
                                                            ))}
                                                        </RadioGroup>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        {hostType === "business" && (
                                            <FormField
                                                control={form.control}
                                                name="business_name"
                                                render={({ field }) => (
                                                    <FormItem className="animate-in fade-in slide-in-from-bottom-1 duration-150">
                                                        <FormLabel>Business / trading name</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Acme Events Ltd." {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        )}

                                        <FormField
                                            control={form.control}
                                            name="phone"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Contact phone</FormLabel>
                                                    <FormControl>
                                                        <Input type="tel" placeholder="+233 20 000 0000" {...field} />
                                                    </FormControl>
                                                    <p className="text-xs text-muted-foreground">
                                                        Use international format — this is saved to your profile.
                                                    </p>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </>
                                )}

                                {/* ── Step 2: Your space ── */}
                                {step === 1 && (
                                    <>
                                        <FormField
                                            control={form.control}
                                            name="venue_types"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>What type of space will you list?</FormLabel>
                                                    <p className="text-xs text-muted-foreground -mt-0.5">Select all that apply</p>
                                                    <div className="grid grid-cols-2 gap-2 pt-1">
                                                        {venueTypes.map((type) => {
                                                            const selected = field.value?.includes(type);
                                                            return (
                                                                <button
                                                                    key={type}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        const next = selected
                                                                            ? field.value.filter((v) => v !== type)
                                                                            : [...(field.value ?? []), type];
                                                                        field.onChange(next);
                                                                    }}
                                                                    className={cn(
                                                                        "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm text-left w-full transition-colors duration-150 active:scale-[0.97] transition-[colors,transform] duration-150",
                                                                        selected
                                                                            ? "border-primary bg-primary/5 text-primary font-medium"
                                                                            : "border-border hover:bg-muted/40 text-foreground",
                                                                    )}
                                                                >
                                                                    <span
                                                                        className={cn(
                                                                            "size-4 rounded-[5px] border flex items-center justify-center shrink-0 transition-colors duration-150",
                                                                            selected ? "bg-primary border-primary" : "border-muted-foreground/40",
                                                                        )}
                                                                    >
                                                                        {selected && (
                                                                            <HugeiconsIcon icon={Tick02Icon} size={10} className="text-primary-foreground" />
                                                                        )}
                                                                    </span>
                                                                    {venueTypeLabels[type]}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="listing_count"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>How many spaces do you plan to list?</FormLabel>
                                                    <FormControl>
                                                        <RadioGroup
                                                            onValueChange={field.onChange}
                                                            value={field.value}
                                                            className="flex gap-2.5 pt-1"
                                                        >
                                                            {(["1", "2-5", "6+"] as const).map((v) => (
                                                                <label
                                                                    key={v}
                                                                    htmlFor={`count-${v}`}
                                                                    className={cn(
                                                                        "flex flex-1 items-center justify-center rounded-xl border py-2.5 cursor-pointer text-sm font-medium transition-colors duration-150 active:scale-[0.97]",
                                                                        field.value === v
                                                                            ? "border-primary bg-primary/5 text-primary"
                                                                            : "border-border hover:bg-muted/40",
                                                                    )}
                                                                >
                                                                    <RadioGroupItem value={v} id={`count-${v}`} className="sr-only" />
                                                                    {v}
                                                                </label>
                                                            ))}
                                                        </RadioGroup>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </>
                                )}

                                {/* ── Step 3: Location & story ── */}
                                {step === 2 && (
                                    <>
                                        <div className="grid grid-cols-2 gap-3">
                                            <FormField
                                                control={form.control}
                                                name="city"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>City</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Accra" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="country"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Country</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Ghana" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <FormField
                                            control={form.control}
                                            name="bio"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Tell guests about yourself</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Describe the kind of host you are, what makes your spaces special, or the events you love hosting…"
                                                            className="resize-none min-h-[130px]"
                                                            maxLength={500}
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <div className="flex items-center justify-between">
                                                        <FormMessage />
                                                        <span
                                                            className={cn(
                                                                "text-xs ml-auto tabular-nums transition-colors duration-200",
                                                                bioLen > 450 ? "text-amber-500 font-medium" : "text-muted-foreground",
                                                            )}
                                                        >
                                                            {bioLen}/500
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground -mt-1">
                                                        Saved to your host profile — guests see this when they view your spaces.
                                                    </p>
                                                </FormItem>
                                            )}
                                        />
                                    </>
                                )}
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between gap-3 pt-6 mt-6 border-t border-border">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="rounded-full gap-1.5 active:scale-[0.97] transition-[transform] duration-150"
                                    disabled={step === 0 || isPending}
                                    onClick={() => setStep((s) => Math.max(s - 1, 0))}
                                >
                                    <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
                                    Back
                                </Button>

                                {isLast ? (
                                    <Button
                                        type="submit"
                                        disabled={isPending}
                                        className="rounded-full px-8 gap-2 active:scale-[0.97] transition-[transform] duration-150"
                                    >
                                        {isPending ? (
                                            <>
                                                <span className="size-3.5 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" />
                                                Submitting…
                                            </>
                                        ) : (
                                            "Submit application"
                                        )}
                                    </Button>
                                ) : (
                                    <Button
                                        type="button"
                                        onClick={handleNext}
                                        className="rounded-full px-8 gap-1.5 active:scale-[0.97] transition-[transform] duration-150"
                                    >
                                        Continue
                                        <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                                    </Button>
                                )}
                            </div>

                            {!user && (
                                <p className="text-xs text-muted-foreground text-center mt-4">
                                    You&apos;ll need an account to apply &mdash;{" "}
                                    <button
                                        type="button"
                                        onClick={() => setAuthOpen(true)}
                                        className="text-primary font-medium underline underline-offset-2"
                                    >
                                        log in or sign up
                                    </button>
                                    .
                                </p>
                            )}
                        </form>
                    </Form>
                </div>
            </div>

            <AuthDialog isOpen={authOpen} onOpenChange={setAuthOpen} defaultTab="register" />
        </>
    );
}
