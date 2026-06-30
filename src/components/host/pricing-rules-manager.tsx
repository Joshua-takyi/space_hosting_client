"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Edit01Icon, Delete01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { usePricingRules, useCreatePricingRule, useUpdatePricingRule, useDeletePricingRule } from "@/hooks/use-pricing-rules";
import { formatGHS } from "@/lib/utils";
import type { PricingRuleResponse, PricingRuleType, CreatePricingRuleRequest } from "@/types";
import { toast } from "sonner";

const RULE_TYPE_LABELS: Record<PricingRuleType, string> = {
    weekend: "Weekend",
    peak_season: "Peak Season",
    holiday: "Holiday",
    off_peak: "Off-Peak",
    custom_date: "Custom Date",
};

const RULE_TYPE_COLORS: Record<PricingRuleType, string> = {
    weekend: "bg-blue-100 text-blue-700 border-blue-200",
    peak_season: "bg-amber-100 text-amber-700 border-amber-200",
    holiday: "bg-red-100 text-red-700 border-red-200",
    off_peak: "bg-emerald-100 text-emerald-700 border-emerald-200",
    custom_date: "bg-purple-100 text-purple-700 border-purple-200",
};

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const RULE_TYPE_NEEDS_DATE_RANGE: PricingRuleType[] = ["peak_season", "holiday", "off_peak", "custom_date"];
const RULE_TYPE_NEEDS_DOW: PricingRuleType[] = ["weekend"];

interface FormState {
    rule_type: PricingRuleType;
    name: string;
    multiplier: string;
    flat_addition: string;
    start_date: string;
    end_date: string;
    day_of_week: string;
    is_active: boolean;
}

const EMPTY_FORM: FormState = {
    rule_type: "weekend",
    name: "",
    multiplier: "",
    flat_addition: "",
    start_date: "",
    end_date: "",
    day_of_week: "",
    is_active: true,
};

function ruleToForm(rule: PricingRuleResponse): FormState {
    return {
        rule_type: rule.rule_type,
        name: rule.name ?? "",
        multiplier: rule.multiplier != null ? String(rule.multiplier) : "",
        flat_addition: rule.flat_addition > 0 ? String(rule.flat_addition / 100) : "",
        start_date: rule.start_date ?? "",
        end_date: rule.end_date ?? "",
        day_of_week: rule.day_of_week != null ? String(rule.day_of_week) : "",
        is_active: rule.is_active,
    };
}

function formToRequest(f: FormState): CreatePricingRuleRequest {
    const req: CreatePricingRuleRequest = {
        rule_type: f.rule_type,
        is_active: f.is_active,
    };
    if (f.name) req.name = f.name;
    if (f.multiplier) req.multiplier = parseFloat(f.multiplier);
    if (f.flat_addition) req.flat_addition = Math.round(parseFloat(f.flat_addition) * 100);
    if (f.start_date) req.start_date = f.start_date;
    if (f.end_date) req.end_date = f.end_date;
    if (f.day_of_week !== "") req.day_of_week = parseInt(f.day_of_week);
    return req;
}

interface PricingRulesManagerProps {
    venueId: string;
}

export function PricingRulesManager({ venueId }: PricingRulesManagerProps) {
    const { data: rules = [], isLoading } = usePricingRules(venueId);
    const { mutate: createRule, isPending: creating } = useCreatePricingRule(venueId);
    const { mutate: updateRule, isPending: updating } = useUpdatePricingRule(venueId);
    const { mutate: deleteRule, isPending: deleting } = useDeletePricingRule(venueId);

    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingRule, setEditingRule] = useState<PricingRuleResponse | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<PricingRuleResponse | null>(null);
    const [form, setForm] = useState<FormState>(EMPTY_FORM);

    function openCreate() {
        setEditingRule(null);
        setForm(EMPTY_FORM);
        setDialogOpen(true);
    }

    function openEdit(rule: PricingRuleResponse) {
        setEditingRule(rule);
        setForm(ruleToForm(rule));
        setDialogOpen(true);
    }

    function handleSave() {
        const req = formToRequest(form);
        if (editingRule) {
            updateRule(
                { ruleId: editingRule.id, data: req },
                {
                    onSuccess: () => { setDialogOpen(false); toast.success("Rule updated"); },
                    onError: (e) => toast.error(e.message ?? "Failed to update rule"),
                },
            );
        } else {
            createRule(req, {
                onSuccess: () => { setDialogOpen(false); toast.success("Rule created"); },
                onError: (e) => toast.error(e.message ?? "Failed to create rule"),
            });
        }
    }

    function handleDelete() {
        if (!deleteTarget) return;
        deleteRule(deleteTarget.id, {
            onSuccess: () => { setDeleteTarget(null); toast.success("Rule deleted"); },
            onError: (e) => toast.error(e.message ?? "Failed to delete rule"),
        });
    }

    const needsDateRange = RULE_TYPE_NEEDS_DATE_RANGE.includes(form.rule_type);
    const needsDow = RULE_TYPE_NEEDS_DOW.includes(form.rule_type);
    const isBusy = creating || updating;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold">Pricing Rules</h2>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Rules adjust the base price for specific dates, days, or seasons.
                    </p>
                </div>
                <Button size="sm" onClick={openCreate}>
                    <HugeiconsIcon icon={Add01Icon} size={15} strokeWidth={2} className="mr-1.5" />
                    Add rule
                </Button>
            </div>

            {isLoading && (
                <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-16 rounded-xl bg-muted animate-pulse" />
                    ))}
                </div>
            )}

            {!isLoading && rules.length === 0 && (
                <div className="rounded-2xl border border-dashed border-border p-8 text-center">
                    <p className="text-sm text-muted-foreground">No pricing rules yet.</p>
                    <p className="text-xs text-muted-foreground mt-1">
                        Add a rule to charge more on weekends, holidays, or peak seasons.
                    </p>
                </div>
            )}

            {!isLoading && rules.length > 0 && (
                <div className="divide-y divide-border rounded-2xl border border-border overflow-hidden">
                    {rules.map((rule) => (
                        <div key={rule.id} className="flex items-center gap-3 px-4 py-3">
                            <Badge
                                variant="outline"
                                className={`text-[11px] font-medium shrink-0 ${RULE_TYPE_COLORS[rule.rule_type]}`}
                            >
                                {RULE_TYPE_LABELS[rule.rule_type]}
                            </Badge>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{rule.name || RULE_TYPE_LABELS[rule.rule_type]}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    {rule.multiplier != null && `${rule.multiplier}× multiplier`}
                                    {rule.multiplier != null && rule.flat_addition > 0 && " + "}
                                    {rule.flat_addition > 0 && `+${formatGHS(rule.flat_addition)} flat`}
                                    {rule.start_date && ` · ${rule.start_date}`}
                                    {rule.end_date && ` – ${rule.end_date}`}
                                    {rule.day_of_week != null && ` · ${DAY_NAMES[rule.day_of_week]}s`}
                                </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                                <span className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
                                    rule.is_active
                                        ? "bg-emerald-100 text-emerald-700"
                                        : "bg-muted text-muted-foreground"
                                }`}>
                                    {rule.is_active && <HugeiconsIcon icon={Tick02Icon} size={10} strokeWidth={3} />}
                                    {rule.is_active ? "Active" : "Inactive"}
                                </span>
                                <Button variant="ghost" size="icon" className="size-8" onClick={() => openEdit(rule)}>
                                    <HugeiconsIcon icon={Edit01Icon} size={14} />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-8 text-destructive hover:text-destructive"
                                    onClick={() => setDeleteTarget(rule)}
                                >
                                    <HugeiconsIcon icon={Delete01Icon} size={14} />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create / Edit Dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>{editingRule ? "Edit pricing rule" : "Add pricing rule"}</DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4 py-2">
                        <div className="space-y-1.5">
                            <Label>Rule type</Label>
                            <Select
                                value={form.rule_type}
                                onValueChange={(v) => setForm((f) => ({ ...f, rule_type: v as PricingRuleType }))}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {(Object.keys(RULE_TYPE_LABELS) as PricingRuleType[]).map((t) => (
                                        <SelectItem key={t} value={t}>{RULE_TYPE_LABELS[t]}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1.5">
                            <Label>Name <span className="text-muted-foreground text-xs font-normal">(optional)</span></Label>
                            <Input
                                value={form.name}
                                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                                placeholder={`e.g. ${RULE_TYPE_LABELS[form.rule_type]} Surcharge`}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <Label>Multiplier <span className="text-muted-foreground text-xs font-normal">(e.g. 1.5)</span></Label>
                                <Input
                                    type="number"
                                    min="0.1"
                                    step="0.05"
                                    value={form.multiplier}
                                    onChange={(e) => setForm((f) => ({ ...f, multiplier: e.target.value }))}
                                    placeholder="1.5"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Flat addition <span className="text-muted-foreground text-xs font-normal">(GH₵)</span></Label>
                                <Input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={form.flat_addition}
                                    onChange={(e) => setForm((f) => ({ ...f, flat_addition: e.target.value }))}
                                    placeholder="0.00"
                                />
                            </div>
                        </div>

                        {needsDow && (
                            <div className="space-y-1.5">
                                <Label>Day of week</Label>
                                <Select
                                    value={form.day_of_week}
                                    onValueChange={(v) => setForm((f) => ({ ...f, day_of_week: v }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select day" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {DAY_NAMES.map((d, i) => (
                                            <SelectItem key={i} value={String(i)}>{d}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}

                        {needsDateRange && (
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Start date</Label>
                                    <Input
                                        type="date"
                                        value={form.start_date}
                                        onChange={(e) => setForm((f) => ({ ...f, start_date: e.target.value }))}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>End date</Label>
                                    <Input
                                        type="date"
                                        value={form.end_date}
                                        onChange={(e) => setForm((f) => ({ ...f, end_date: e.target.value }))}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                role="switch"
                                aria-checked={form.is_active}
                                onClick={() => setForm((f) => ({ ...f, is_active: !f.is_active }))}
                                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                                    form.is_active ? "bg-primary" : "bg-input"
                                }`}
                            >
                                <span
                                    className={`pointer-events-none inline-block size-4 rounded-full bg-white shadow-lg transition-transform ${
                                        form.is_active ? "translate-x-4" : "translate-x-0"
                                    }`}
                                />
                            </button>
                            <Label className="cursor-pointer" onClick={() => setForm((f) => ({ ...f, is_active: !f.is_active }))}>
                                Active
                            </Label>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={isBusy}>
                            Cancel
                        </Button>
                        <Button onClick={handleSave} disabled={isBusy}>
                            {isBusy ? "Saving…" : editingRule ? "Save changes" : "Add rule"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete confirm */}
            <AlertDialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete pricing rule?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently remove the &ldquo;{deleteTarget?.name || RULE_TYPE_LABELS[deleteTarget?.rule_type ?? "weekend"]}&rdquo; rule.
                            Existing bookings are not affected.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            disabled={deleting}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            {deleting ? "Deleting…" : "Delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
