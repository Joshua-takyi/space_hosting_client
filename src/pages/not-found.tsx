import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
    const navigate = useNavigate();
    return (
        <main className="flex items-center justify-center min-h-[calc(100dvh-4rem)]">
            <div className="flex flex-col gap-10 items-center">
                <h2 className="text-[clamp(1.125rem,3vw+0.25rem,3.5rem)] font-black tracking-tighter">Page Not Found</h2>
                <p className="text-[clamp(0.875rem,2vw+0.5rem,1.5rem)] tracking-tighter">
                    The page you are looking for might have been removed had its name changed or is temporarily unavailable.
                </p>
                <Button onClick={() => navigate("/")}>Go to Homepage</Button>
            </div>
        </main>
    );
}
