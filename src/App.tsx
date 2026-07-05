import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/dashboard-layout";
import MainLayout from "./layouts/main-layout";
import { RoleGuard } from "./lib/route-guard";
import ScrollToTop from "./lib/scroll-to-top";
import ActivityLog from "./pages/activity-log";
import AdminBookingsView from "./pages/admin-bookings-view";
import Bookings from "./pages/bookings";
import CookiePolicy from "./pages/cookie-policy";
import Dashboard from "./pages/dashboard";
import HomePage from "./pages/homepag";
import Attributes from "./pages/manage";
import Messages from "./pages/messages";
import NotFoundPage from "./pages/not-found";
import Notifications from "./pages/notifications";
import Payouts from "./pages/payouts";
import PromoCodes from "./pages/promo-codes";
import Promotions from "./pages/promotions";
import Reports from "./pages/reports";
import Reviews from "./pages/reviews";
import TermsPage from "./pages/terms";
import Transactions from "./pages/transactions";
import UnauthorizedPage from "./pages/unauthorized";
import UsersPage from "./pages/users";
import VenuePage from "./pages/venue";
import PrivateVenues from "./pages/venues";
import HostVenuesPage from "./pages/my-venues";
import NewVenuePage from "./pages/my-venue-new";
export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<ScrollToTop />}>
                    <Route element={<MainLayout />}>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/venue/:slug" element={<VenuePage />} />
                        <Route path="/unauthorized" element={<UnauthorizedPage />} />
                        <Route path="/cookies" element={<CookiePolicy />} />
                        <Route path="/terms" element={<TermsPage />} />
                        <Route path="/privacy" element={<TermsPage />} />
                    </Route>
                </Route>
                <Route path="*" element={<NotFoundPage />} />
                <Route element={<RoleGuard allowed={["admin", "host"]} redirectTo="/unauthorized" />}>
                    <Route element={<DashboardLayout />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/venues" element={<PrivateVenues />} />
                        <Route path="/my-venues" element={<HostVenuesPage />} />
                        <Route path="/venue/new" element={<NewVenuePage />} />
                        <Route path="/bookings/:id/view" element={<AdminBookingsView />} />
                        <Route path="/bookings" element={<Bookings />} />
                        <Route path="/users" element={<UsersPage />} />
                        {/* <Route path="/admin/venue/:id" element={<AdminVenueView />} /> */}
                        <Route path="/reviews" element={<Reviews />} />
                        <Route path="/audit-logs" element={<ActivityLog />} />
                        <Route path="/promotions" element={<Promotions />} />
                        <Route path="/reports" element={<Reports />} />
                        <Route path="/promo-codes" element={<PromoCodes />} />
                        <Route path="/notifications" element={<Notifications />} />
                        <Route path="/messages" element={<Messages />} />
                        <Route path="/transactions" element={<Transactions />} />
                        <Route path="/payouts" element={<Payouts />} />
                        <Route path="/attributes" element={<Attributes />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
