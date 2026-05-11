"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { services } from "@/data/site";

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Service() {
    const [hovered, setHovered] = useState(null);
    const topServices = services.slice(0, 3);
    const bottomServices = services.slice(3);

    return (
        <section style={{ background: "#fff", overflow: "hidden" }}>

            {/* ── TOP SPLIT: sticky label + feature rows ── */}
            <div style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
                <div className="container">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 0 }}>

                        {/* Left sticky panel */}
                        <motion.div {...fadeUp(0)} style={{
                            padding: "100px 60px 100px 0",
                            borderRight: "1px solid rgba(0,0,0,0.07)",
                            position: "sticky",
                            top: 100,
                            alignSelf: "start",
                        }}>
                            <p style={{ color: "#c8a96e", fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 20 }}>
                                What We Do
                            </p>
                            <h2 style={{ color: "#111", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: 24 }}>
                                Everything From <br />
                                <span style={{ color: "#c8a96e" }}>Build</span> To <span style={{ color: "#c8a96e" }}>Finish</span>
                            </h2>
                            <p style={{ color: "rgba(0,0,0,0.45)", fontSize: 15, lineHeight: 1.8, marginBottom: 40 }}>
                                We handle every stage — structural construction, interior finishing, design, and decoration — delivering complete turnkey solutions.
                            </p>
                            <Link href="/service" style={{
                                display: "inline-flex", alignItems: "center", gap: 12,
                                background: "#111", color: "#fff",
                                padding: "16px 32px", fontSize: 13, fontWeight: 700,
                                letterSpacing: 2, textTransform: "uppercase", textDecoration: "none",
                                transition: "background .25s",
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = "#c8a96e"}
                                onMouseLeave={e => e.currentTarget.style.background = "#111"}
                            >
                                All Services <i className="fa-solid fa-arrow-right" />
                            </Link>

                            {/* mini stat */}
                            <div style={{ marginTop: 56, paddingTop: 40, borderTop: "1px solid rgba(0,0,0,0.07)" }}>
                                <div style={{ fontSize: "2.8rem", fontWeight: 800, color: "#111", lineHeight: 1 }}>6+</div>
                                <div style={{ color: "rgba(0,0,0,0.4)", fontSize: 14, marginTop: 6 }}>Core service areas</div>
                            </div>
                        </motion.div>

                        {/* Right: numbered feature rows */}
                        <div>
                            {topServices.map((svc, i) => (
                                <FeatureRow
                                    key={i}
                                    svc={svc}
                                    index={i}
                                    isHovered={hovered === i}
                                    onEnter={() => setHovered(i)}
                                    onLeave={() => setHovered(null)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── BOTTOM: 3 image cards ── */}
            <div style={{ background: "#f8f6f2", padding: "80px 0" }}>
                <div className="container">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
                        {bottomServices.map((svc, i) => (
                            <BottomCard key={i} svc={svc} delay={i * 0.12} />
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
}

/* ── Feature Row (top 3) ── */
function FeatureRow({ svc, index, isHovered, onEnter, onLeave }) {
    return (
        <motion.div
            {...fadeUp(index * 0.1)}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr 320px",
                alignItems: "center",
                gap: 32,
                padding: "44px 0 44px 48px",
                borderBottom: "1px solid rgba(0,0,0,0.07)",
                cursor: "pointer",
                transition: "background .3s",
                background: isHovered ? "rgba(200,169,110,0.04)" : "transparent",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Gold accent bar on hover */}
            <motion.div
                style={{
                    position: "absolute", left: 0, top: 0, bottom: 0, width: 3,
                    background: "#c8a96e",
                    originY: 0,
                }}
                animate={{ scaleY: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            />

            {/* Number */}
            <div style={{
                fontSize: "3.5rem", fontWeight: 800, lineHeight: 1,
                color: isHovered ? "#c8a96e" : "rgba(0,0,0,0.08)",
                transition: "color .3s",
                fontVariantNumeric: "tabular-nums",
            }}>
                {String(index + 1).padStart(2, "0")}
            </div>

            {/* Text */}
            <div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: "50%",
                        background: isHovered ? "#c8a96e" : "#f0ece4",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "background .3s",
                        flexShrink: 0,
                    }}>
                        <i className={`fa-solid ${svc.icon}`} style={{ color: isHovered ? "#fff" : "#c8a96e", fontSize: 15, transition: "color .3s" }} />
                    </div>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#111", margin: 0 }}>
                        {svc.title}
                    </h3>
                </div>
                <p style={{ color: "rgba(0,0,0,0.45)", fontSize: 14, lineHeight: 1.7, margin: 0, maxWidth: 380 }}>
                    {svc.brief}
                </p>
                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.25 }}
                            style={{ marginTop: 16 }}
                        >
                            <Link href="/service-details" style={{
                                display: "inline-flex", alignItems: "center", gap: 8,
                                color: "#c8a96e", fontSize: 13, fontWeight: 700,
                                letterSpacing: 1.5, textTransform: "uppercase", textDecoration: "none",
                            }}>
                                Learn More <i className="fa-solid fa-arrow-right" />
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Image reveal */}
            <div style={{ height: 180, overflow: "hidden", flexShrink: 0 }}>
                <motion.img
                    src={svc.img}
                    alt={svc.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    animate={{ scale: isHovered ? 1.06 : 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                />
            </div>
        </motion.div>
    );
}

/* ── Bottom Card (bottom 3) ── */
function BottomCard({ svc, delay }) {
    const [hov, setHov] = useState(false);

    return (
        <motion.div
            {...fadeUp(delay)}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
                position: "relative",
                height: 340,
                overflow: "hidden",
                cursor: "pointer",
            }}
        >
            {/* image */}
            <motion.img
                src={svc.img}
                alt={svc.title}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                animate={{ scale: hov ? 1.07 : 1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
            />

            {/* gradient */}
            <div style={{
                position: "absolute", inset: 0,
                background: hov
                    ? "linear-gradient(to top, rgba(0,0,0,0.92) 50%, rgba(0,0,0,0.3) 100%)"
                    : "linear-gradient(to top, rgba(0,0,0,0.75) 40%, rgba(0,0,0,0.15) 100%)",
                transition: "background .4s",
            }} />

            {/* content */}
            <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column", justifyContent: "flex-end",
                padding: "28px 28px 32px",
            }}>
                <motion.div
                    style={{
                        width: 44, height: 44, borderRadius: "50%",
                        background: "#c8a96e",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        marginBottom: 14,
                    }}
                    animate={{ scale: hov ? 1.1 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    <i className={`fa-solid ${svc.icon}`} style={{ color: "#fff", fontSize: 16 }} />
                </motion.div>

                <h3 style={{ color: "#fff", fontSize: "1.15rem", fontWeight: 700, marginBottom: 8 }}>
                    {svc.title}
                </h3>

                <AnimatePresence>
                    {hov && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            style={{ overflow: "hidden" }}
                        >
                            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, lineHeight: 1.7, marginBottom: 14 }}>
                                {svc.brief}
                            </p>
                            <Link href="/service-details" style={{
                                display: "inline-flex", alignItems: "center", gap: 8,
                                color: "#c8a96e", fontSize: 12, fontWeight: 700,
                                letterSpacing: 1.5, textTransform: "uppercase", textDecoration: "none",
                            }}>
                                Learn More <i className="fa-solid fa-arrow-right" />
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
