import { create } from "zustand";
import type { NotificationResponse } from "@/types";

interface NotificationDialogState {
    notification: NotificationResponse | null;
    open: (notification: NotificationResponse) => void;
    close: () => void;
}

export const useNotificationDialogStore = create<NotificationDialogState>((set) => ({
    notification: null,
    open: (notification) => set({ notification }),
    close: () => set({ notification: null }),
}));
