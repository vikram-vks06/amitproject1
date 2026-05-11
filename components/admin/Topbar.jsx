"use client";
import Link from "next/link";
export default function AdminTopbar({ title }) {
    return (
        <header style={{
            height: 60,
            background: "#fff",
            borderBottom: "1px solid #e5e7eb",
            display: "flex", alignItems: "center",
            padding: "0 24px", gap: 16,
            position: "sticky", top: 0, zIndex: 9,
        }}>
            <div style={{ flex: 1 }}>
                <h1 style={{ color: "#111", fontSize: 17, fontWeight: 700, margin: 0 }}>{title}</h1>
            </div>

            <Link href="/" target="_blank" style={{
                display: "flex", alignItems: "center", gap: 7,
                background: "#f5f5f5", border: "1px solid #e5e7eb",
                padding: "7px 14px", textDecoration: "none",
                color: "#555", fontSize: 13, fontWeight: 500,
                transition: "all .2s", whiteSpace: "nowrap",
            }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.color = "#c8a96e"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#555"; }}
            >
                <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: 11 }} />
                View Site
            </Link>

            <div style={{ position: "relative" }}>
                <i className="fa-solid fa-magnifying-glass" style={{
                    position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)",
                    color: "#bbb", fontSize: 12,
                }} />
                <input
                    placeholder="Search..."
                    style={{
                        background: "#f5f5f5", border: "1px solid #e5e7eb",
                        color: "#333", fontSize: 13,
                        padding: "7px 12px 7px 30px",
                        width: 190, outline: "none",
                        transition: "border-color .2s",
                    }}
                    onFocus={e => e.target.style.borderColor = "#c8a96e"}
                    onBlur={e => e.target.style.borderColor = "#e5e7eb"}
                />
            </div>

            <button style={{
                position: "relative", background: "#f5f5f5",
                border: "1px solid #e5e7eb",
                width: 36, height: 36, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#888", fontSize: 14, transition: "all .2s",
            }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.color = "#c8a96e"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#888"; }}
            >
                <i className="fa-solid fa-bell" />
                <span style={{
                    position: "absolute", top: 7, right: 7,
                    width: 6, height: 6, borderRadius: "50%", background: "#c8a96e",
                }} />
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer" }}>
                <div style={{
                    width: 34, height: 34, borderRadius: "50%",
                    background: "linear-gradient(135deg,#c8a96e,#8a6a3a)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 700, color: "#fff",
                }}>A</div>
                <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
                    <span style={{ color: "#111", fontSize: 13, fontWeight: 600 }}>Admin</span>
                    <span style={{ color: "#aaa", fontSize: 11 }}>Super Admin</span>
                </div>
            </div>
        </header>
    );
}
