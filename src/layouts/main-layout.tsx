import { Footer } from "@/components/landing/footer";
import { Navbar } from "@/components/landing/navbar";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 py-20">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
