"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import ProjectCard from "@/components/ui/cards/project-card";
import { projects } from "@/data/site";

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 36 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Project() {
    return (
        <section style={{ background: "linear-gradient(160deg, #f8f6f2 0%, #fff 50%, #f5f3ef 100%)", padding: "100px 0" }}>
            <div className="container">

                {/* Header */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 32, marginBottom: 56 }}>
                    <motion.div {...fadeUp(0)}>
                        <p style={{ color: "#c8a96e", fontSize: 12, letterSpacing: 4, textTransform: "uppercase", marginBottom: 14 }}>
                            Our Portfolio
                        </p>
                        <h2 style={{ color: "#111", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, lineHeight: 1.15, margin: 0 }}>
                            Work That <span style={{ color: "#c8a96e" }}>Speaks</span> For Itself
                        </h2>
                    </motion.div>
                    <motion.div {...fadeUp(0.1)}>
                        <Link href="/portfolio" style={{
                            display: "inline-flex", alignItems: "center", gap: 10,
                            color: "#111", fontSize: 13, fontWeight: 700,
                            letterSpacing: 2, textTransform: "uppercase", textDecoration: "none",
                            borderBottom: "2px solid #c8a96e", paddingBottom: 4,
                            transition: "color .25s",
                        }}
                            onMouseEnter={e => e.currentTarget.style.color = "#c8a96e"}
                            onMouseLeave={e => e.currentTarget.style.color = "#111"}
                        >
                            View All <i className="fa-solid fa-arrow-right" />
                        </Link>
                    </motion.div>
                </div>

                {/* 3-col grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                    {projects.map((item, i) => (
                        <motion.div key={i} {...fadeUp(i * 0.08)}>
                            <ProjectCard data={item} tall={i === 0 || i === 4} />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
