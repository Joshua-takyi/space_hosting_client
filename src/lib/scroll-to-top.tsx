import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scroll({ top: 0, behavior: "smooth" });
    }, [pathname]);
    return <Outlet />;
}
