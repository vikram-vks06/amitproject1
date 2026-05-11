"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { teams } from "@/data/site";
import TeamCard from "@/components/ui/cards/team-card";

export default function Team() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <section
            ref={ref}
            style={{
                background: "linear-gradient(160deg, #f8f6f2 0%, #fff 50%, #f5f3ef 100%)",
                position: "relative",
                overflow: "hidden",
                padding: "120px 0 140px",
            }}
        >
            {/* subtle grid lines */}
            <div style={{
                position: "absolute", inset: 0, zIndex: 0,
                backgroundImage: `
                    linear-gradient(rgba(200,169,110,0.08) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(200,169,110,0.08) 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
                maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
            }} />

            <div className="container" style={{ position: "relative", zIndex: 1 }}>

                {/* heading */}
                <motion.div
                    className="text-center"
                    style={{ marginBottom: 70 }}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 20 }}>
                        <div style={{ width: 40, height: 2, background: "var(--bs-primary,#c8a96e)" }} />
                        <span style={{
                            color: "var(--bs-primary,#c8a96e)", fontSize: "0.78rem",
                            fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em",
                        }}>
                            Meet The Experts
                        </span>
                        <div style={{ width: 40, height: 2, background: "var(--bs-primary,#c8a96e)" }} />
                    </div>
                    <h2 style={{
                        color: "#111", fontWeight: 900, margin: 0,
                        fontSize: "clamp(2rem,4.5vw,3.2rem)",
                        lineHeight: 1.1, letterSpacing: "-0.02em",
                    }}>
                        The Brilliant Minds{" "}
                        <span style={{ WebkitTextStroke: "1px rgba(0,0,0,0.2)", color: "transparent" }}>
                            Behind Every Build
                        </span>
                    </h2>
                </motion.div>

                {/* 4 cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
                    {teams.slice(0, 4).map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 60, scale: 0.95 }}
                            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.12 }}
                        >
                            <TeamCard data={member} />
                        </motion.div>
                    ))}
                </div>

                {/* cta */}
                <motion.div
                    className="text-center"
                    style={{ marginTop: 60 }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <Link href="/contact" style={{
                        display: "inline-flex", alignItems: "center", gap: 10,
                        background: "var(--bs-primary,#c8a96e)",
                        color: "#fff", padding: "14px 32px",
                        borderRadius: 10, fontSize: "0.85rem",
                        fontWeight: 700, textDecoration: "none",
                        textTransform: "uppercase", letterSpacing: "0.08em",
                    }}>
                        Start Your Project
                        <i className="fa-solid fa-arrow-right icon-arrow-corner" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
