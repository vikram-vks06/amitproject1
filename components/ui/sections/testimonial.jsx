"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Stars = () => (
    <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
        {[...Array(5)].map((_, i) => (
            <i key={i} className="fa-solid fa-star" style={{ color: "#c8a96e", fontSize: 14 }} />
        ))}
    </div>
);

import { testimonials } from "@/data/site";

export default function Testimonial({ data, dark = true }) {
    if (!data) data = testimonials;
    const [active, setActive] = useState(0);
    const item = data[active];
    const bg = dark ? "#0d0d0d" : "linear-gradient(160deg,#f8f6f2 0%,#fff 50%,#f5f3ef 100%)";
    const headingColor = dark ? "#fff" : "#111";
    const textColor = dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)";
    const borderColor = dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
    const thumbBorder = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)";

    return (
        <section style={{ background: bg, padding: "100px 0", overflow: "hidden" }}>
            <div className="container">

                {/* Header */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24, marginBottom: 64 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p style={{ color: "#c8a96e", fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>
                            Client Stories
                        </p>
                        <h2 style={{ color: headingColor, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, lineHeight: 1.15, margin: 0 }}>
                            What Our Clients <span style={{ color: "#c8a96e" }}>Say</span>
                        </h2>
                    </motion.div>
                    {/* nav arrows */}
                    <div style={{ display: "flex", gap: 10 }}>
                        {["left", "right"].map((dir) => (
                            <button
                                key={dir}
                                onClick={() => setActive(dir === "left"
                                    ? (active - 1 + data.length) % data.length
                                    : (active + 1) % data.length
                                )}
                                style={{
                                    width: 48, height: 48, border: `1px solid ${borderColor}`,
                                    background: "transparent", cursor: "pointer",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)",
                                    fontSize: 14, transition: "all .25s",
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = "#c8a96e"; e.currentTarget.style.color = "#0d0d0d"; e.currentTarget.style.borderColor = "#c8a96e"; }}
                                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)"; e.currentTarget.style.borderColor = borderColor; }}
                            >
                                <i className={`fa-solid fa-chevron-${dir}`} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main split layout */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 60, alignItems: "center" }}>

                    {/* Left: active quote */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 30 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <Stars />

                            {/* big quote mark */}
                            <div style={{ color: "#c8a96e", fontSize: 80, lineHeight: 0.6, marginBottom: 28, fontFamily: "Georgia, serif", opacity: 0.4 }}>
                                &ldquo;
                            </div>

                            <p style={{
                                color: headingColor, fontSize: "clamp(1.1rem,2vw,1.35rem)",
                                lineHeight: 1.75, fontWeight: 400, marginBottom: 40,
                            }}>
                                {item.quote}
                            </p>

                            {/* client info row */}
                            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    style={{
                                        width: 60, height: 60, borderRadius: "50%",
                                        objectFit: "cover",
                                        border: "2px solid #c8a96e",
                                        flexShrink: 0,
                                    }}
                                />
                                <div>
                                    <div style={{ color: headingColor, fontWeight: 700, fontSize: 16 }}>{item.name}</div>
                                    <div style={{ color: "#c8a96e", fontSize: 13, marginTop: 2 }}>{item.designation}</div>
                                </div>
                                <div style={{
                                    marginLeft: "auto",
                                    padding: "6px 16px",
                                    border: "1px solid rgba(200,169,110,0.3)",
                                    color: "#c8a96e", fontSize: 11,
                                    letterSpacing: 2, textTransform: "uppercase",
                                }}>
                                    {item.project}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Right: thumbnail stack */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {data.map((t, i) => (
                            <motion.div
                                key={i}
                                onClick={() => setActive(i)}
                                whileHover={{ x: 6 }}
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                style={{
                                    display: "flex", alignItems: "center", gap: 16,
                                    padding: "16px 20px",
                                    border: `1px solid ${i === active ? "#c8a96e" : thumbBorder}`,
                                    background: i === active
                                        ? (dark ? "rgba(200,169,110,0.08)" : "rgba(200,169,110,0.06)")
                                        : "transparent",
                                    cursor: "pointer",
                                    transition: "border-color .25s, background .25s",
                                    position: "relative",
                                    overflow: "hidden",
                                }}
                            >
                                {/* active left bar */}
                                {i === active && (
                                    <motion.div
                                        layoutId="activeBar"
                                        style={{
                                            position: "absolute", left: 0, top: 0, bottom: 0,
                                            width: 3, background: "#c8a96e",
                                        }}
                                    />
                                )}
                                <img
                                    src={t.img}
                                    alt={t.name}
                                    style={{
                                        width: 48, height: 48, borderRadius: "50%",
                                        objectFit: "cover", flexShrink: 0,
                                        opacity: i === active ? 1 : 0.5,
                                        transition: "opacity .25s",
                                        border: i === active ? "2px solid #c8a96e" : "2px solid transparent",
                                    }}
                                />
                                <div style={{ minWidth: 0 }}>
                                    <div style={{
                                        color: i === active ? headingColor : textColor,
                                        fontWeight: 600, fontSize: 14,
                                        transition: "color .25s",
                                    }}>
                                        {t.name}
                                    </div>
                                    <div style={{ color: "#c8a96e", fontSize: 12, marginTop: 2, opacity: i === active ? 1 : 0.6 }}>
                                        {t.designation}
                                    </div>
                                </div>
                                <div style={{
                                    marginLeft: "auto", flexShrink: 0,
                                    color: textColor, fontSize: 12,
                                    opacity: i === active ? 0.7 : 0.35,
                                }}>
                                    {t.project}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>

                {/* Progress dots */}
                <div style={{ display: "flex", gap: 8, marginTop: 48, justifyContent: "center" }}>
                    {data.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActive(i)}
                            style={{
                                width: i === active ? 28 : 8, height: 8,
                                background: i === active ? "#c8a96e" : (dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)"),
                                border: "none", cursor: "pointer", padding: 0,
                                transition: "width .3s, background .3s",
                            }}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}
