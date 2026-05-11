"use client";
import { useEffect } from "react";

export default function AdminModal({ open, onClose, title, children, width = 560 }) {
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [open]);

    if (!open) return null;

    return (
        <div style={{
            position: "fixed", inset: 0, zIndex: 1000,
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(3px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: 20,
        }} onClick={onClose}>
            <div style={{
                background: "#fff",
                border: "1px solid #e5e7eb",
                width: "100%", maxWidth: width,
                maxHeight: "90vh", overflowY: "auto",
                boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
            }} onClick={e => e.stopPropagation()}>
                <div style={{
                    padding: "18px 22px",
                    borderBottom: "1px solid #f0f0f0",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    position: "sticky", top: 0, background: "#fff", zIndex: 1,
                }}>
                    <h3 style={{ color: "#111", fontSize: 15, fontWeight: 700, margin: 0 }}>{title}</h3>
                    <button onClick={onClose} style={{
                        background: "#f5f5f5", border: "1px solid #e5e7eb",
                        width: 30, height: 30, cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#888", fontSize: 12, transition: "all .2s",
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#fee2e2"; e.currentTarget.style.color = "#ef4444"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.color = "#888"; }}
                    >
                        <i className="fa-solid fa-xmark" />
                    </button>
                </div>
                <div style={{ padding: "22px" }}>{children}</div>
            </div>
        </div>
    );
}
