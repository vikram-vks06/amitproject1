"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import AdminSidebar from "@/components/admin/Sidebar";
import AdminTopbar from "@/components/admin/Topbar";

const TITLES = {
    "/admin":              "Dashboard",
    "/admin/services":     "Services",
    "/admin/team":         "Team",
    "/admin/projects":     "Projects",
    "/admin/testimonials": "Testimonials",
    "/admin/contacts":     "Contacts",
};

export default function AdminLayout({ children }) {
    const router   = useRouter();
    const pathname = usePathname();
    const [auth, setAuth]           = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        const ok = localStorage.getItem("arcatec_admin");
        if (!ok) { router.replace("/admin/login"); return; }
        setAuth(true);
    }, [router]);

    if (!auth) return (
        <div style={{ minHeight: "100vh", background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <i className="fa-solid fa-spinner fa-spin" style={{ color: "#c8a96e", fontSize: 28 }} />
        </div>
    );

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: "#f5f5f5", fontFamily: "var(--space-grotesk, sans-serif)" }}>
            <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden" }}>
                <AdminTopbar title={TITLES[pathname] ?? "Admin"} />
                <main style={{ flex: 1, padding: "24px", overflowY: "auto", background: "#f5f5f5" }}>
                    {children}
                </main>
            </div>
        </div>
    );
}
