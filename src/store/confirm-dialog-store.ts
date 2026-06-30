import { create } from "zustand";
import type { ReactNode } from "react";

export type ConfirmVariant = "default" | "destructive";

export interface ConfirmOptions {
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: ConfirmVariant;
    isLoading?: boolean;
    loadingMsg?: ReactNode;
    textarea?: {
        label?: string;
        placeholder?: string;
    };
    onConfirm: (reason?: string) => void;
}

interface ConfirmDialogState {
    open: boolean;
    options: ConfirmOptions | null;
    confirm: (options: ConfirmOptions) => void;
    close: () => void;
}

export const useConfirmDialogStore = create<ConfirmDialogState>((set) => ({
    open: false,
    options: null,
    confirm: (options) => set({ open: true, options }),
    close: () => set({ open: false }),
}));
