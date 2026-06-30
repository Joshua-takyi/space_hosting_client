"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useCreateCategory, useUpdateCategory } from "@/hooks";
import type { CategoryResponse } from "@/types";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { categorySchema, type CategoryFormValues } from "@/validators/admin";

interface CategoryFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    category?: CategoryResponse;
}

function slugify(value: string): string {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function CategoryFormDialog({ open, onOpenChange, category }: CategoryFormDialogProps) {
    const isEdit = !!category;
    const { mutate: create, isPending: creating } = useCreateCategory();
    const { mutate: update, isPending: updating } = useUpdateCategory();
    const isPending = creating || updating;

    const form = useForm<CategoryFormValues>({
        resolver: zodResolver(categorySchema) as any,
        defaultValues: { name: "", label: "", slug: "", description: "", icon_name: "", sort_order: 0, color_hex: "", is_active: true },
    });

    useEffect(() => {
        if (open) {
            form.reset(
                category
                    ? {
                          name: category.name,
                          label: category.label,
                          slug: category.slug ?? "",
                          description: category.description ?? "",
                          icon_name: category.icon_name ?? "",
                          sort_order: category.sort_order,
                          color_hex: category.color_hex ?? "",
                          is_active: category.is_active,
                      }
                    : { name: "", label: "", slug: "", description: "", icon_name: "", sort_order: 0, color_hex: "", is_active: true },
            );
        }
    }, [open, category, form]);

    function onSubmit(values: CategoryFormValues) {
        const payload = {
            name: values.name,
            label: values.label,
            slug: values.slug || undefined,
            description: values.description || undefined,
            icon_name: values.icon_name || undefined,
            sort_order: values.sort_order,
            color_hex: values.color_hex || undefined,
        };

        if (isEdit) {
            update(
                { id: category.id, data: { ...payload, is_active: values.is_active } },
                {
                    onSuccess: () => {
                        toast.success("Category updated");
                        onOpenChange(false);
                    },
                    onError: (err) => toast.error(err.message),
                },
            );
        } else {
            create(payload, {
                onSuccess: () => {
                    toast.success("Category created");
                    onOpenChange(false);
                },
                onError: (err) => toast.error(err.message),
            });
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{isEdit ? "Edit category" : "New category"}</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Name <span className="text-destructive">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="conference_room" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="label"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Label <span className="text-destructive">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Conference Room"
                                            {...field}
                                            onChange={(e) => {
                                                field.onChange(e.target.value);
                                                if (!isEdit && !form.getFieldState("slug").isDirty) {
                                                    form.setValue("slug", slugify(e.target.value));
                                                }
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="slug"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Slug</FormLabel>
                                    <FormControl>
                                        <Input placeholder="conference-room" {...field} value={field.value ?? ""} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Short description…"
                                            className="resize-none"
                                            rows={2}
                                            {...field}
                                            value={field.value ?? ""}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-3">
                            <FormField
                                control={form.control}
                                name="icon_name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Icon name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="BuildingIcon" {...field} value={field.value ?? ""} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="sort_order"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Sort order</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                min={0}
                                                placeholder="0"
                                                {...field}
                                                value={field.value ?? ""}
                                                onChange={(e) => field.onChange(e.target.value)}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="color_hex"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Colour</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="color"
                                                value={field.value && /^#[0-9a-fA-F]{6}$/.test(field.value) ? field.value : "#2563eb"}
                                                onChange={(e) => field.onChange(e.target.value)}
                                                className="size-9 shrink-0 rounded-lg border cursor-pointer bg-transparent p-0.5"
                                                aria-label="Pick colour"
                                            />
                                            <Input placeholder="#2563eb" {...field} value={field.value ?? ""} />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {isEdit && (
                            <FormField
                                control={form.control}
                                name="is_active"
                                render={({ field }) => (
                                    <FormItem className="flex items-center justify-between rounded-lg border px-4 py-3">
                                        <FormLabel className="mb-0 cursor-pointer">Active</FormLabel>
                                        <FormControl>
                                            <Switch checked={field.value ?? true} onCheckedChange={field.onChange} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        )}

                        <div className="flex justify-end gap-3 pt-2">
                            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isPending}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isPending} className="min-w-24">
                                {isPending ? "Saving…" : isEdit ? "Save changes" : "Create"}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
