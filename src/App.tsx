import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/main-layout";
import HomePage from "./pages/homepag";
import NotFoundPage from "./pages/not-found";
import VenuePage from "./pages/venue";
import TermsPage from "./pages/terms";
import DashboardLayout from "./layouts/dashboard-layout";
import UsersPage from "./pages/users";
import Dashboard from "./pages/dashboard";
import ActivityLog from "./pages/activity-log";
import Notifications from "./pages/notifications";
import Messages from "./pages/messages";
import Transactions from "./pages/transactions";
import Payouts from "./pages/payouts";
export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/venues/:slug" element={<VenuePage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/privacy" element={<TermsPage />} />
                </Route>
                <Route element={<DashboardLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/users" element={<UsersPage />} />
                    <Route path="/activity-logs" element={<ActivityLog />} />
                    <Route path="/notifications" element={<Notifications />} />
                    <Route path="/messages" element={<Messages />} />
                    <Route path="/transactions" element={<Transactions />} />
                    <Route path="/payouts" element={<Payouts />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
}
