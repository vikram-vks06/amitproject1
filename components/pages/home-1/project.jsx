"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ProjectCard from "@/components/ui/cards/project-card";
import { projectTabs, projects } from "@/data/site";

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 36 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Project() {
    const [tab, setTab] = useState("Show All");

    const filtered = projects.filter(p =>
        tab === "Show All" ? true : p.filter === tab
    );

    return (
        <section style={{ background: "#fff", padding: "100px 0 0" }}>
            <div className="container">

                {/* ── Header row ── */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 32, marginBottom: 56 }}>
                    <motion.div {...fadeUp(0)} style={{ maxWidth: 520 }}>
                        <p style={{ color: "#c8a96e", fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 14 }}>
                            Our Portfolio
                        </p>
                        <h2 style={{ color: "#111", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, lineHeight: 1.15, margin: 0 }}>
                            Projects That <span style={{ color: "#c8a96e" }}>Define</span> Our Craft
                        </h2>
                    </motion.div>

                    {/* Filter pills */}
                    <motion.div {...fadeUp(0.1)} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {projectTabs.map((t) => (
                            <button
                                key={t}
                                onClick={() => setTab(t)}
                                style={{
                                    padding: "10px 22px",
                                    fontSize: 13, fontWeight: 600, letterSpacing: 1,
                                    textTransform: "uppercase", cursor: "pointer",
                                    border: tab === t ? "1px solid #c8a96e" : "1px solid rgba(0,0,0,0.12)",
                                    background: tab === t ? "#c8a96e" : "transparent",
                                    color: tab === t ? "#0d0d0d" : "rgba(0,0,0,0.5)",
                                    transition: "all .25s",
                                }}
                            >
                                {t}
                            </button>
                        ))}
                    </motion.div>
                </div>

                {/* ── Asymmetric grid ── */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={tab}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                    >
                        {filtered.length > 0 && (
                            <>
                                {/* Row 1: featured large + 2 stacked */}
                                <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16, marginBottom: 16 }}>
                                    <motion.div {...fadeUp(0)}>
                                        <ProjectCard data={filtered[0]} tall />
                                    </motion.div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                                        {filtered[1] && (
                                            <motion.div {...fadeUp(0.1)} style={{ flex: 1 }}>
                                                <ProjectCard data={filtered[1]} />
                                            </motion.div>
                                        )}
                                        {filtered[2] && (
                                            <motion.div {...fadeUp(0.2)} style={{ flex: 1 }}>
                                                <ProjectCard data={filtered[2]} />
                                            </motion.div>
                                        )}
                                    </div>
                                </div>

                                {/* Row 2: remaining 3 equal */}
                                {filtered.length > 3 && (
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                                        {filtered.slice(3).map((item, i) => (
                                            <motion.div key={i} {...fadeUp(i * 0.1)}>
                                                <ProjectCard data={item} />
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* ── View All CTA strip ── */}
                <motion.div
                    {...fadeUp(0.2)}
                    style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        flexWrap: "wrap", gap: 20,
                        borderTop: "1px solid rgba(0,0,0,0.07)",
                        margin: "60px 0 0", padding: "40px 0 80px",
                    }}
                >
                    <p style={{ color: "rgba(0,0,0,0.4)", fontSize: 15, margin: 0 }}>
                        Showing <strong style={{ color: "#111" }}>{filtered.length}</strong> of <strong style={{ color: "#111" }}>{projects.length}</strong> projects
                    </p>
                    <Link href="/portfolio" style={{
                        display: "inline-flex", alignItems: "center", gap: 12,
                        background: "#111", color: "#fff",
                        padding: "16px 36px", fontSize: 13, fontWeight: 700,
                        letterSpacing: 2, textTransform: "uppercase", textDecoration: "none",
                        transition: "background .25s",
                    }}
                        onMouseEnter={e => e.currentTarget.style.background = "#c8a96e"}
                        onMouseLeave={e => e.currentTarget.style.background = "#111"}
                    >
                        View All Projects <i className="fa-solid fa-arrow-right" />
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}
