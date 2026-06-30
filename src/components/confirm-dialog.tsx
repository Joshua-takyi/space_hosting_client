import { useState } from "react";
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
import { buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isLoading?: boolean;
    loadingMsg?: React.ReactNode;
    variant?: "default" | "destructive" | "success";
    textarea?: {
        label?: string;
        placeholder?: string;
    };
    onConfirm: (reason?: string) => void;
}

export function ConfirmDialog({
    open,
    onOpenChange,
    title,
    description,
    loadingMsg,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    variant = "default",
    textarea,
    onConfirm,
    isLoading,
}: ConfirmDialogProps) {
    const [reason, setReason] = useState("");

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
                </AlertDialogHeader>
                {textarea && (
                    <div className="px-6 pb-2">
                        {textarea.label && <label className="text-sm font-medium mb-1.5 block">{textarea.label}</label>}
                        <Textarea placeholder={textarea.placeholder} value={reason} onChange={(e) => setReason(e.target.value)} />
                    </div>
                )}
                <AlertDialogFooter>
                    <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={() => onConfirm(reason || undefined)}
                        className={
                            variant === "destructive"
                                ? buttonVariants({ variant: "destructive" })
                                : variant === "success"
                                  ? buttonVariants({ variant: "success" })
                                  : undefined
                        }
                    >
                        {isLoading ? <div className="items-center gap-2">{loadingMsg}</div> : confirmLabel}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
