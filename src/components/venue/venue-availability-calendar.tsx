"use client";

import { useState, useMemo } from "react";
import { useVenueBookedSlots } from "@/hooks/use-bookings";
import { useBlockedDates } from "@/hooks/use-blocked-dates";
import type { BookedSlot } from "@/types";

interface VenueAvailabilityCalendarProps {
    venueId: string;
}

function getDaysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number) {
    return new Date(year, month, 1).getDay();
}

function toDateKey(date: Date) {
    return `${date.getFullYear()}-${String(date.getMonth()).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatTime(iso: string) {
    return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDateHeading(year: number, month: number, day: number) {
    return new Date(year, month, day).toLocaleDateString([], {
        weekday: "short",
        month: "short",
        day: "numeric",
    });
}

// Map each calendar day key → list of slots that touch that day
function buildDaySlotMap(slots: BookedSlot[]): Map<string, BookedSlot[]> {
    const map = new Map<string, BookedSlot[]>();
    for (const slot of slots) {
        const start = new Date(slot.start_time);
        const end = new Date(slot.end_time);
        const cursor = new Date(start);
        cursor.setHours(0, 0, 0, 0);
        const endDay = new Date(end);
        endDay.setHours(0, 0, 0, 0);
        while (cursor <= endDay) {
            const key = toDateKey(cursor);
            const existing = map.get(key) ?? [];
            existing.push(slot);
            map.set(key, existing);
            cursor.setDate(cursor.getDate() + 1);
        }
    }
    return map;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

interface MonthGridProps {
    year: number;
    month: number;
    daySlotMap: Map<string, BookedSlot[]>;
    blockedSet: Set<string>;
    today: Date;
    selectedKey: string | null;
    onSelectDay: (key: string | null) => void;
}

function MonthGrid({ year, month, daySlotMap, blockedSet, today, selectedKey, onSelectDay }: MonthGridProps) {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDow = getFirstDayOfWeek(year, month);
    const todayKey = toDateKey(today);

    const cells: (number | null)[] = [
        ...Array(firstDow).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
    while (cells.length % 7 !== 0) cells.push(null);

    return (
        <div>
            <p className="text-sm font-semibold mb-3 text-center">
                {MONTHS[month]} {year}
            </p>
            <div className="grid grid-cols-7 gap-y-1">
                {WEEKDAYS.map((d) => (
                    <div key={d} className="text-center text-[11px] font-medium text-muted-foreground pb-1.5">
                        {d}
                    </div>
                ))}
                {cells.map((day, idx) => {
                    if (!day) return <div key={`empty-${idx}`} />;

                    const cellDate = new Date(year, month, day);
                    const key = toDateKey(cellDate);
                    const isPast = cellDate < today && key !== todayKey;
                    const isToday = key === todayKey;
                    const isBlocked = blockedSet.has(key) && !isPast;
                    const hasBookings = daySlotMap.has(key) && !isPast && !isBlocked;
                    const isSelected = key === selectedKey;

                    return (
                        <button
                            key={key}
                            disabled={isPast || isBlocked || !hasBookings}
                            onClick={() => onSelectDay(isSelected ? null : key)}
                            title={
                                isBlocked ? "Unavailable — blocked by host" :
                                hasBookings ? "Has bookings — click to see times" :
                                undefined
                            }
                            className={[
                                "relative flex flex-col items-center justify-center rounded-full w-8 h-8 mx-auto text-xs select-none transition-colors",
                                isPast
                                    ? "text-muted-foreground/35 cursor-default"
                                    : isBlocked
                                    ? "bg-destructive/15 text-destructive font-medium cursor-not-allowed line-through"
                                    : hasBookings
                                    ? isSelected
                                        ? "bg-amber-500 text-white font-semibold"
                                        : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 font-medium hover:bg-amber-200 dark:hover:bg-amber-800/60 cursor-pointer"
                                    : isToday
                                    ? "ring-1 ring-primary text-primary font-semibold cursor-default"
                                    : "text-foreground cursor-default",
                            ]
                                .filter(Boolean)
                                .join(" ")}
                        >
                            {day}
                            {hasBookings && !isSelected && (
                                <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-amber-500 dark:bg-amber-400" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

interface BookedTimesProps {
    dateKey: string;
    slots: BookedSlot[];
}

function BookedTimes({ dateKey, slots }: BookedTimesProps) {
    // Parse "YYYY-MM-DD" from the key we built
    const [y, m, d] = dateKey.split("-").map(Number);
    return (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-4 space-y-2">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wide">
                {formatDateHeading(y, m, d)} — booked times
            </p>
            <ul className="space-y-1.5">
                {slots.map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span className="font-medium">{formatTime(s.start_time)}</span>
                        <span className="text-muted-foreground">–</span>
                        <span className="font-medium">{formatTime(s.end_time)}</span>
                        <span className={[
                            "ml-auto text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded-full font-medium",
                            s.status === "confirmed"
                                ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                                : "bg-secondary text-muted-foreground",
                        ].join(" ")}>
                            {s.status}
                        </span>
                    </li>
                ))}
            </ul>
            <p className="text-[11px] text-muted-foreground pt-1">
                The venue may still be available outside these hours.
            </p>
        </div>
    );
}

export function VenueAvailabilityCalendar({ venueId }: VenueAvailabilityCalendarProps) {
    const today = useMemo(() => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        return d;
    }, []);

    const [offset, setOffset] = useState(0);
    const [selectedKey, setSelectedKey] = useState<string | null>(null);

    const { data: slots, isLoading, isError } = useVenueBookedSlots(venueId);
    const { blockedSet } = useBlockedDates(venueId);

    const daySlotMap = useMemo(() => buildDaySlotMap(slots ?? []), [slots]);

    const months: { year: number; month: number }[] = useMemo(() => {
        const base = new Date(today.getFullYear(), today.getMonth() + offset, 1);
        return [
            { year: base.getFullYear(), month: base.getMonth() },
            {
                year: new Date(base.getFullYear(), base.getMonth() + 1, 1).getFullYear(),
                month: new Date(base.getFullYear(), base.getMonth() + 1, 1).getMonth(),
            },
        ];
    }, [today, offset]);

    const selectedSlots = selectedKey ? (daySlotMap.get(selectedKey) ?? null) : null;

    return (
        <section>
            <h2 className="font-display text-2xl font-semibold mb-1">Availability</h2>
            <p className="text-sm text-muted-foreground mb-5">
                {isLoading
                    ? "Loading schedule…"
                    : "Highlighted dates have bookings. Click a date to see the booked hours."}
            </p>

            {isError && (
                <p className="text-sm text-muted-foreground">Could not load availability. Try refreshing.</p>
            )}

            {!isError && (
                <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-6">
                    {/* Navigation */}
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => { setOffset((o) => Math.max(0, o - 1)); setSelectedKey(null); }}
                            disabled={offset === 0}
                            aria-label="Previous months"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-sm disabled:opacity-30 hover:bg-secondary transition-colors"
                        >
                            ‹
                        </button>
                        <button
                            onClick={() => { setOffset((o) => o + 1); setSelectedKey(null); }}
                            aria-label="Next months"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-sm hover:bg-secondary transition-colors"
                        >
                            ›
                        </button>
                    </div>

                    {/* Two-month grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {months.map(({ year, month }) => (
                            <MonthGrid
                                key={`${year}-${month}`}
                                year={year}
                                month={month}
                                daySlotMap={daySlotMap}
                                blockedSet={blockedSet}
                                today={today}
                                selectedKey={selectedKey}
                                onSelectDay={setSelectedKey}
                            />
                        ))}
                    </div>

                    {/* Booked time details for selected day */}
                    {selectedSlots && selectedKey && (
                        <BookedTimes dateKey={selectedKey} slots={selectedSlots} />
                    )}

                    {/* Legend */}
                    <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-border text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                            <span className="inline-flex w-5 h-5 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 text-[10px]">8</span>
                            Has bookings
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="inline-flex w-5 h-5 items-center justify-center rounded-full bg-destructive/15 text-destructive line-through text-[10px]">8</span>
                            Blocked by host
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="inline-flex w-5 h-5 items-center justify-center rounded-full ring-1 ring-primary text-primary text-[10px]">8</span>
                            Today
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="inline-flex w-5 h-5 items-center justify-center rounded-full text-foreground text-[10px]">8</span>
                            Available
                        </span>
                    </div>
                </div>
            )}
        </section>
    );
}
