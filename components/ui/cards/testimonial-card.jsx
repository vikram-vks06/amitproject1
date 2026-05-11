"use client";
import { useState } from "react";

export default function TestimonialCard({ data }) {
    const [hov, setHov] = useState(false);

    return (
        <div
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
                background: hov ? "rgba(200,169,110,0.07)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${hov ? "rgba(200,169,110,0.4)" : "rgba(255,255,255,0.08)"}`,
                padding: "36px 32px",
                transition: "border-color .3s, background .3s",
                height: "100%",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* stars */}
            <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
                {[...Array(5)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star" style={{ color: "#c8a96e", fontSize: 12 }} />
                ))}
            </div>

            {/* quote mark */}
            <div style={{ color: "#c8a96e", fontSize: 48, lineHeight: 0.7, marginBottom: 20, fontFamily: "Georgia,serif", opacity: 0.5 }}>
                &ldquo;
            </div>

            {/* quote text */}
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, lineHeight: 1.75, marginBottom: 28, flex: 1 }}>
                {data.quote}
            </p>

            {/* divider */}
            <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 24 }} />

            {/* client row */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <img
                    src={data.img}
                    alt={data.name}
                    style={{
                        width: 48, height: 48, borderRadius: "50%",
                        objectFit: "cover", flexShrink: 0,
                        border: "2px solid #c8a96e",
                    }}
                />
                <div style={{ minWidth: 0 }}>
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{data.name}</div>
                    <div style={{ color: "#c8a96e", fontSize: 12, marginTop: 2 }}>{data.designation}</div>
                </div>
                {data.project && (
                    <div style={{
                        marginLeft: "auto", flexShrink: 0,
                        padding: "4px 12px",
                        border: "1px solid rgba(200,169,110,0.25)",
                        color: "rgba(200,169,110,0.7)", fontSize: 10,
                        letterSpacing: 1.5, textTransform: "uppercase",
                    }}>
                        {data.project}
                    </div>
                )}
            </div>
        </div>
    );
}
