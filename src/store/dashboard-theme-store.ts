import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";

interface DashboardThemeState {
    theme: Theme;
    toggle: () => void;
}

function applyTheme(theme: Theme) {
    document.documentElement.classList.toggle("dark", theme === "dark");
}

export const useDashboardThemeStore = create<DashboardThemeState>()(
    persist(
        (set) => ({
            theme: "light",
            toggle: () =>
                set((s) => {
                    const next: Theme = s.theme === "dark" ? "light" : "dark";
                    applyTheme(next);
                    return { theme: next };
                }),
        }),
        {
            name: "dashboard-theme",
            onRehydrateStorage: () => (state) => {
                if (state) applyTheme(state.theme);
            },
        },
    ),
);
