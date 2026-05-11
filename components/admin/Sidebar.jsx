"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
    { href: "/admin",              icon: "fa-gauge",              label: "Dashboard"    },
    { href: "/admin/services",     icon: "fa-screwdriver-wrench", label: "Services"     },
    { href: "/admin/team",         icon: "fa-users",              label: "Team"         },
    { href: "/admin/projects",     icon: "fa-folder-open",        label: "Projects"     },
    { href: "/admin/testimonials", icon: "fa-quote-left",         label: "Testimonials" },
    { href: "/admin/contacts",     icon: "fa-envelope",           label: "Contacts"     },
];

export default function AdminSidebar({ collapsed, setCollapsed }) {
    const pathname = usePathname();
    const router   = useRouter();

    const logout = () => {
        localStorage.removeItem("arcatec_admin");
        router.push("/admin/login");
    };

    return (
        <aside style={{
            width: collapsed ? 64 : 230,
            minHeight: "100vh",
            background: "#fff",
            borderRight: "1px solid #e5e7eb",
            display: "flex", flexDirection: "column",
            transition: "width .3s cubic-bezier(.4,0,.2,1)",
            flexShrink: 0, zIndex: 10,
        }}>
            {/* Logo */}
            <div style={{
                padding: collapsed ? "20px 0" : "20px 16px",
                borderBottom: "1px solid #f0f0f0",
                display: "flex", alignItems: "center",
                justifyContent: collapsed ? "center" : "space-between",
                gap: 8, overflow: "hidden",
            }}>
                {!collapsed && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <img src="/image/arcatec.svg" alt="logo" style={{ height: 26, filter: "brightness(0)" }} />
                        <span style={{ color: "#111", fontSize: 17, fontWeight: 700 }}>Arcatec</span>
                    </div>
                )}
                {collapsed && <img src="/image/arcatec.svg" alt="logo" style={{ height: 26, filter: "brightness(0)" }} />}
                <button onClick={() => setCollapsed(!collapsed)} style={{
                    background: "#f5f5f5", border: "1px solid #e5e7eb",
                    width: 26, height: 26, cursor: "pointer", color: "#888",
                    fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                }}>
                    <i className={`fa-solid fa-chevron-${collapsed ? "right" : "left"}`} />
                </button>
            </div>

            {!collapsed && (
                <div style={{ padding: "16px 16px 6px", color: "#aaa", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>
                    Main Menu
                </div>
            )}

            <nav style={{ flex: 1, padding: "6px 0" }}>
                {NAV.map(({ href, icon, label }) => {
                    const active = pathname === href;
                    return (
                        <Link key={href} href={href} style={{
                            display: "flex", alignItems: "center",
                            gap: 10,
                            padding: collapsed ? "12px 0" : "11px 16px",
                            justifyContent: collapsed ? "center" : "flex-start",
                            textDecoration: "none",
                            background: active ? "rgba(200,169,110,0.1)" : "transparent",
                            borderLeft: active ? "3px solid #c8a96e" : "3px solid transparent",
                            transition: "background .15s",
                        }}
                            onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#f9f9f9"; }}
                            onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
                            title={collapsed ? label : ""}
                        >
                            <i className={`fa-solid ${icon}`} style={{
                                color: active ? "#c8a96e" : "#9ca3af",
                                fontSize: 14, width: 16, textAlign: "center", flexShrink: 0,
                            }} />
                            {!collapsed && (
                                <span style={{
                                    color: active ? "#111" : "#555",
                                    fontSize: 13, fontWeight: active ? 600 : 400,
                                    whiteSpace: "nowrap",
                                }}>
                                    {label}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div style={{ padding: "12px 0", borderTop: "1px solid #f0f0f0" }}>
                <button onClick={logout} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: collapsed ? "11px 0" : "11px 16px",
                    justifyContent: collapsed ? "center" : "flex-start",
                    width: "100%", background: "none", border: "none", cursor: "pointer",
                }}
                    onMouseEnter={e => e.currentTarget.style.background = "#fff0f0"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    title={collapsed ? "Logout" : ""}
                >
                    <i className="fa-solid fa-right-from-bracket" style={{ color: "#ef4444", fontSize: 14, width: 16, textAlign: "center" }} />
                    {!collapsed && <span style={{ color: "#ef4444", fontSize: 13 }}>Logout</span>}
                </button>
            </div>
        </aside>
    );
}
