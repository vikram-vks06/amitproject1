"use client";
import StatCard from "@/components/admin/StatCard";
import Link from "next/link";

const RECENT = [
    { text: "Skyline Tower Complex added",        time: "2 min ago",  color: "#c8a96e" },
    { text: "New testimonial from Mark Donnel",   time: "1 hr ago",   color: "#3b82f6" },
    { text: "New enquiry from layla@email.com",   time: "3 hrs ago",  color: "#22c55e" },
    { text: "Team member Sarah Mitchell updated", time: "Yesterday",  color: "#ec4899" },
    { text: "Interior Design service updated",    time: "2 days ago", color: "#a78bfa" },
];

const PROJECTS = [
    { name: "Skyline Tower Complex", category: "Building",  status: "Completed",   year: 2024 },
    { name: "The Amber Villa",       category: "Residence", status: "Completed",   year: 2023 },
    { name: "Luxe Living Room",      category: "Interior",  status: "In Progress", year: 2023 },
    { name: "Meridian Office Park",  category: "Building",  status: "Completed",   year: 2022 },
    { name: "Coastal Dream Home",    category: "Residence", status: "On Hold",     year: 2022 },
];

const statusColor  = (s) => s === "Completed" ? "#16a34a" : s === "In Progress" ? "#c8a96e" : "#ef4444";
const statusBg     = (s) => s === "Completed" ? "#dcfce7" : s === "In Progress" ? "rgba(200,169,110,0.12)" : "#fee2e2";

const QUICK = [
    { href: "/admin/services",     icon: "fa-screwdriver-wrench", label: "Add Service",     color: "#c8a96e" },
    { href: "/admin/team",         icon: "fa-user-plus",          label: "Add Team Member", color: "#3b82f6" },
    { href: "/admin/projects",     icon: "fa-folder-plus",        label: "Add Project",     color: "#22c55e" },
    { href: "/admin/contacts",     icon: "fa-envelope-open",      label: "View Contacts",   color: "#ec4899" },
];

export default function AdminDashboard() {
    return (
        <div>
            {/* Welcome */}
            <div style={{
                background: "#fff",
                border: "1px solid #e5e7eb",
                padding: "24px 28px", marginBottom: 24,
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14,
            }}>
                <div>
                    <p style={{ color: "#c8a96e", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", margin: "0 0 4px", fontWeight: 600 }}>Welcome back</p>
                    <h2 style={{ color: "#111", fontSize: 20, fontWeight: 700, margin: 0 }}>Good morning, Admin 👋</h2>
                    <p style={{ color: "#888", fontSize: 13, margin: "5px 0 0" }}>Here&apos;s what&apos;s happening with your site today.</p>
                </div>
                <Link href="/admin/contacts" style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    background: "#c8a96e", color: "#fff",
                    padding: "11px 22px", fontWeight: 700, fontSize: 12,
                    letterSpacing: 1, textTransform: "uppercase", textDecoration: "none",
                }}>
                    <i className="fa-solid fa-envelope" /> View Enquiries
                </Link>
            </div>

            {/* Stat cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 24 }}>
                <StatCard icon="fa-screwdriver-wrench" label="Services"     value="6"  change={20}  color="#c8a96e" />
                <StatCard icon="fa-users"              label="Team Members" value="8"  change={12}  color="#3b82f6" />
                <StatCard icon="fa-folder-open"        label="Projects"     value="6"  change={8}   color="#22c55e" />
                <StatCard icon="fa-quote-left"         label="Testimonials" value="6"  change={33}  color="#a78bfa" />
                <StatCard icon="fa-envelope"           label="Contacts"     value="24" change={-5}  color="#ec4899" />
            </div>

            {/* Main grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 18, alignItems: "start" }}>

                {/* Projects table */}
                <div style={{ background: "#fff", border: "1px solid #e5e7eb" }}>
                    <div style={{ padding: "16px 22px", borderBottom: "1px solid #f0f0f0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <h3 style={{ color: "#111", fontSize: 14, fontWeight: 700, margin: 0 }}>Recent Projects</h3>
                        <Link href="/admin/projects" style={{ color: "#c8a96e", fontSize: 12, textDecoration: "none", fontWeight: 600 }}>View All →</Link>
                    </div>
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse" }}>
                            <thead>
                                <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                                    {["Project", "Category", "Year", "Status"].map(h => (
                                        <th key={h} style={{ padding: "11px 22px", textAlign: "left", color: "#aaa", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {PROJECTS.map((p, i) => (
                                    <tr key={i} style={{ borderBottom: "1px solid #f9f9f9", transition: "background .15s" }}
                                        onMouseEnter={e => e.currentTarget.style.background = "#fafafa"}
                                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                                    >
                                        <td style={{ padding: "13px 22px", color: "#111", fontSize: 13, fontWeight: 500 }}>{p.name}</td>
                                        <td style={{ padding: "13px 22px" }}>
                                            <span style={{ background: "rgba(200,169,110,0.1)", color: "#c8a96e", fontSize: 11, padding: "3px 9px", fontWeight: 600 }}>{p.category}</span>
                                        </td>
                                        <td style={{ padding: "13px 22px", color: "#888", fontSize: 13 }}>{p.year}</td>
                                        <td style={{ padding: "13px 22px" }}>
                                            <span style={{ background: statusBg(p.status), color: statusColor(p.status), fontSize: 11, padding: "3px 9px", fontWeight: 600 }}>{p.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right column */}
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

                    {/* Quick actions */}
                    <div style={{ background: "#fff", border: "1px solid #e5e7eb" }}>
                        <div style={{ padding: "16px 18px", borderBottom: "1px solid #f0f0f0" }}>
                            <h3 style={{ color: "#111", fontSize: 14, fontWeight: 700, margin: 0 }}>Quick Actions</h3>
                        </div>
                        <div style={{ padding: "14px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                            {QUICK.map(({ href, icon, label, color }) => (
                                <Link key={href} href={href} style={{
                                    display: "flex", flexDirection: "column", alignItems: "center", gap: 7,
                                    padding: "14px 8px", textDecoration: "none",
                                    border: "1px solid #e5e7eb", background: "#fafafa",
                                    transition: "border-color .2s, background .2s", textAlign: "center",
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.background = `${color}10`; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.background = "#fafafa"; }}
                                >
                                    <i className={`fa-solid ${icon}`} style={{ color, fontSize: 18 }} />
                                    <span style={{ color: "#555", fontSize: 11, fontWeight: 600 }}>{label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Recent activity */}
                    <div style={{ background: "#fff", border: "1px solid #e5e7eb" }}>
                        <div style={{ padding: "16px 18px", borderBottom: "1px solid #f0f0f0" }}>
                            <h3 style={{ color: "#111", fontSize: 14, fontWeight: 700, margin: 0 }}>Recent Activity</h3>
                        </div>
                        <div style={{ padding: "6px 0" }}>
                            {RECENT.map((r, i) => (
                                <div key={i} style={{
                                    display: "flex", alignItems: "flex-start", gap: 11,
                                    padding: "11px 18px",
                                    borderBottom: i < RECENT.length - 1 ? "1px solid #f5f5f5" : "none",
                                }}>
                                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: r.color, marginTop: 5, flexShrink: 0 }} />
                                    <div style={{ flex: 1 }}>
                                        <p style={{ color: "#333", fontSize: 13, margin: "0 0 2px", lineHeight: 1.4 }}>{r.text}</p>
                                        <span style={{ color: "#bbb", fontSize: 11 }}>{r.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
