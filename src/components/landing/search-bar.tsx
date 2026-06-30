"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, Location01Icon, Search01Icon, SparklesIcon, Building01Icon, Building06Icon } from "@hugeicons/core-free-icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useVenueSearch } from "@/hooks/use-venues";
import { cn } from "@/lib/utils";
import type { CategoryResponse } from "@/types";
import { Link, useNavigate } from "react-router-dom";

const EVENT_TYPES = [
    "Wedding & Reception",
    "Birthday Party",
    "Corporate Meeting",
    "Conference & Seminar",
    "Product Launch",
    "Team Building",
    "Concert & Live Show",
    "Photo & Film Shoot",
    "Baby Shower",
    "Graduation Celebration",
    "Networking Event",
    "Workshop & Training",
];

interface SearchBarProps {
    categories: CategoryResponse[];
}

interface DropdownFieldProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    icon: any;
    label: string;
    placeholder: string;
    value: string;
    options: string[];
    onChange: (val: string) => void;
}

function DropdownField({ icon, label, placeholder, value, options, onChange }: DropdownFieldProps) {
    const [open, setOpen] = useState(false);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger className="flex items-center gap-2.5 px-4 py-3 rounded-xl hover:bg-muted/60 transition-colors w-full text-left sm:min-w-[190px]">
                <HugeiconsIcon icon={icon} size={18} className="text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-foreground uppercase tracking-widest">{label}</p>
                    <p className={cn("text-sm truncate mt-0.5", value ? "text-foreground font-medium" : "text-muted-foreground")}>
                        {value || placeholder}
                    </p>
                </div>
                <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    size={14}
                    className={cn("text-muted-foreground transition-transform duration-200 shrink-0", open && "rotate-180")}
                />
            </PopoverTrigger>

            <PopoverContent align="start" className="w-64 p-2 gap-0">
                <div className="flex flex-col max-h-[300px] overflow-y-auto">
                    {value && (
                        <button
                            onClick={() => {
                                onChange("");
                                setOpen(false);
                            }}
                            className="text-left px-3 py-2 text-xs text-muted-foreground rounded-xl hover:bg-muted transition-colors mb-1 border-b border-border pb-2"
                        >
                            Clear selection
                        </button>
                    )}
                    {options.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => {
                                onChange(opt);
                                setOpen(false);
                            }}
                            className={cn(
                                "text-left px-3 py-2.5 text-sm rounded-xl transition-colors",
                                value === opt ? "bg-primary text-primary-foreground font-medium" : "hover:bg-muted text-foreground",
                            )}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    );
}

export function SearchBar({ categories }: SearchBarProps) {
    const [eventType, setEventType] = useState("");
    const [spaceType, setSpaceType] = useState("");
    const [city, setCity] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);
    const navigate = useNavigate();

    const spaceOptions = categories.map((c) => c.label || c.name);

    // Debounce the venue-name/city query before hitting /venues/search.
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedQuery(city.trim()), 300);
        return () => clearTimeout(timer);
    }, [city]);

    const { data: suggestions, isFetching: suggestionsLoading } = useVenueSearch(debouncedQuery, 5);
    const results = suggestions?.data ?? [];
    const showDropdown = showSuggestions && debouncedQuery.length >= 2 && (suggestionsLoading || results.length > 0);

    function handleSearch() {
        const params = new URLSearchParams();
        if (city.trim()) params.set("city", city.trim());
        if (eventType) params.set("event_type", eventType);
        const matched = categories.find((c) => (c.label || c.name) === spaceType);
        if (matched) params.set("category", matched.name);
        navigate(`/venues?${params.toString()}`);
    }

    return (
        <div className="w-full max-w-4xl mx-auto bg-card border border-border rounded-3xl sm:rounded-full overflow-hidden">
            <div className="w-f mx-auto bg-card border border-border rounded-3xl sm:rounded-full overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center p-2 gap-1 sm:gap-0">
                    {/* Event type */}
                    <DropdownField
                        icon={SparklesIcon}
                        label="Event type"
                        placeholder="What's the occasion?"
                        value={eventType}
                        options={EVENT_TYPES}
                        onChange={setEventType}
                    />

                    <div className="hidden sm:block w-px bg-border/70 self-stretch my-2" />

                    {/* Space type */}
                    <DropdownField
                        icon={Building01Icon}
                        label="Space type"
                        placeholder={spaceOptions.length ? "Type of space" : "Any space"}
                        value={spaceType}
                        options={spaceOptions}
                        onChange={setSpaceType}
                    />

                    <div className="hidden sm:block w-px bg-border/70 self-stretch my-2" />

                    {/* City / venue name */}
                    <div className="relative flex items-center gap-2.5 px-4 py-3 rounded-xl hover:bg-muted/60 transition-colors sm:flex-1">
                        <HugeiconsIcon icon={Location01Icon} size={18} className="text-muted-foreground shrink-0" />
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-bold text-foreground uppercase tracking-widest">City</p>
                            <input
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                onFocus={() => setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                                placeholder="Search by city or venue name"
                                className="w-full bg-transparent border-0 p-0 outline-none text-sm text-foreground placeholder:text-muted-foreground mt-0.5"
                                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                            />
                        </div>

                        {showDropdown && (
                            <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-20 rounded-2xl border border-border bg-card overflow-hidden">
                                {suggestionsLoading && results.length === 0 ? (
                                    <p className="px-4 py-3 text-sm text-muted-foreground">Searching venues…</p>
                                ) : (
                                    <ul className="max-h-72 overflow-y-auto">
                                        {results.map((venue) => (
                                            <li key={venue.id}>
                                                <Link
                                                    to={`/venues/${venue.slug}`}
                                                    onMouseDown={(e) => e.preventDefault()}
                                                    onClick={() => setShowSuggestions(false)}
                                                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/60 transition-colors"
                                                >
                                                    <div className="relative size-10 rounded-lg overflow-hidden bg-muted shrink-0">
                                                        {venue.thumbnail_url && (
                                                            <img
                                                                loading="lazy"
                                                                src={venue.thumbnail_url}
                                                                alt={venue.name}
                                                                className="object-cover"
                                                                sizes="40px"
                                                            />
                                                        )}
                                                    </div>
                                                    <div className="flex-1 min-w-0 text-left">
                                                        <p className="text-sm font-medium text-foreground truncate">{venue.name}</p>
                                                        <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                                                            <HugeiconsIcon icon={Building06Icon} size={12} />
                                                            {venue.city}
                                                            {venue.country ? `, ${venue.country}` : ""}
                                                        </p>
                                                    </div>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Search button */}
                    <button
                        onClick={handleSearch}
                        className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 active:scale-95 text-primary-foreground font-semibold text-sm px-7 py-3.5 rounded-2xl sm:rounded-full shrink-0 transition-all"
                    >
                        <HugeiconsIcon icon={Search01Icon} size={16} />
                        <span className="hidden sm:inline">Search</span>
                        <span className="sm:hidden">Find Venues</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
