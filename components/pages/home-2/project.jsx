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
    ).slice(0, 5);

    const col1 = filtered.filter((_, i) => i % 2 === 0);
    const col2 = filtered.filter((_, i) => i % 2 !== 0);

    return (
        <section style={{ background: "#0d0d0d", padding: "100px 0" }}>
            <div className="container">

                {/* Header */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 32, marginBottom: 56 }}>
                    <motion.div {...fadeUp(0)}>
                        <p style={{ color: "#c8a96e", fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 14 }}>
                            Our Portfolio
                        </p>
                        <h2 style={{ color: "#fff", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, lineHeight: 1.15, margin: 0 }}>
                            Last Projects <span style={{ color: "#c8a96e" }}>We Designed</span>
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
                                    border: tab === t ? "1px solid #c8a96e" : "1px solid rgba(255,255,255,0.12)",
                                    background: tab === t ? "#c8a96e" : "transparent",
                                    color: tab === t ? "#0d0d0d" : "rgba(255,255,255,0.4)",
                                    transition: "all .25s",
                                }}
                            >
                                {t}
                            </button>
                        ))}
                    </motion.div>
                </div>

                {/* Offset masonry: col2 starts 80px lower */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={tab}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                            {col1.map((item, i) => (
                                <motion.div key={i} {...fadeUp(i * 0.1)}>
                                    <ProjectCard data={item} tall={i === 0} />
                                </motion.div>
                            ))}
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 80 }}>
                            {col2.map((item, i) => (
                                <motion.div key={i} {...fadeUp(i * 0.1 + 0.1)}>
                                    <ProjectCard data={item} />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* CTA */}
                <motion.div {...fadeUp(0.3)} style={{ textAlign: "center", marginTop: 60 }}>
                    <Link href="/portfolio" style={{
                        display: "inline-flex", alignItems: "center", gap: 12,
                        border: "1px solid rgba(200,169,110,0.4)", color: "#c8a96e",
                        padding: "16px 40px", fontSize: 13, fontWeight: 700,
                        letterSpacing: 2, textTransform: "uppercase", textDecoration: "none",
                        transition: "all .25s",
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#c8a96e"; e.currentTarget.style.color = "#0d0d0d"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#c8a96e"; }}
                    >
                        Explore Full Portfolio <i className="fa-solid fa-arrow-right" />
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}
