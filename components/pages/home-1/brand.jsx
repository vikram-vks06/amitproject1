"use client";
import { brands } from "@/data/site";

const track = [...brands, ...brands];
const half = Math.ceil(track.length / 2);
const row1 = track.slice(0, half);
const row2 = track.slice(half);

export default function Brand() {
    return (
        <section style={{ background: "#0d0d0d", padding: "90px 0", overflow: "hidden" }}>

            {/* Header */}
            <div className="container" style={{ textAlign: "center", marginBottom: 56 }}>
                <p style={{ color: "#c8a96e", fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>
                    Our Partners
                </p>
                <h2 style={{ color: "#fff", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 700, margin: 0 }}>
                    Trusted by Industry <span style={{ color: "#c8a96e" }}>Leaders</span>
                </h2>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 15, marginTop: 14, maxWidth: 480, marginInline: "auto" }}>
                    We collaborate with world-class brands to deliver premium construction and design solutions.
                </p>
            </div>

            {/* Marquee rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <MarqueeRow items={row1} direction="left" />
                <MarqueeRow items={row2} direction="right" />
            </div>

        </section>
    );
}

function MarqueeRow({ items, direction }) {
    const doubled = [...items, ...items];
    const anim = direction === "left" ? "brand-scroll-left" : "brand-scroll-right";

    return (
        <div style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)" }}>
            <div style={{
                display: "flex",
                gap: 16,
                width: "max-content",
                animation: `${anim} 35s linear infinite`,
            }}>
                {doubled.map((item, i) => (
                    <BrandPill key={i} item={item} />
                ))}
            </div>
            <style>{`
                @keyframes brand-scroll-left {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
                @keyframes brand-scroll-right {
                    from { transform: translateX(-50%); }
                    to   { transform: translateX(0); }
                }
            `}</style>
        </div>
    );
}

function BrandPill({ item }) {
    return (
        <div
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 28px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                whiteSpace: "nowrap",
                cursor: "default",
                transition: "border-color .25s, background .25s",
            }}
            onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(200,169,110,0.5)";
                e.currentTarget.style.background = "rgba(200,169,110,0.06)";
            }}
            onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
            }}
        >
            <img
                src={item.img}
                alt={item.name}
                style={{ width: 28, height: 28, objectFit: "contain", opacity: 0.75 }}
            />
            <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, fontWeight: 600, letterSpacing: 0.5 }}>
                {item.name}
            </span>
        </div>
    );
}
