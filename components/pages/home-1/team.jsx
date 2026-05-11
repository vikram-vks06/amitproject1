"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { teams } from "@/data/site";
import TeamCard from "@/components/ui/cards/team-card";

const stats = [
    { count: "45+", label: "Team Members", icon: "fa-users" },
    { count: "12+", label: "Years Experience", icon: "fa-award" },
    { count: "850+", label: "Projects Done", icon: "fa-building" },
    { count: "320+", label: "Happy Clients", icon: "fa-star" },
];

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

            {/* glow orbs */}
            <div style={{
                position: "absolute", top: "10%", left: "5%", zIndex: 0,
                width: 400, height: 400, borderRadius: "50%",
                background: "radial-gradient(circle, rgba(200,169,110,0.12) 0%, transparent 70%)",
                pointerEvents: "none",
            }} />
            <div style={{
                position: "absolute", bottom: "10%", right: "5%", zIndex: 0,
                width: 500, height: 500, borderRadius: "50%",
                background: "radial-gradient(circle, rgba(200,169,110,0.10) 0%, transparent 70%)",
                pointerEvents: "none",
            }} />

            <div className="container" style={{ position: "relative", zIndex: 1 }}>

                {/* ── HEADER ── */}
                <div className="row align-items-end justify-content-between" style={{ marginBottom: 70 }}>
                    <div className="col-lg-7">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                                <div style={{ width: 40, height: 2, background: "var(--bs-primary,#c8a96e)" }} />
                                <span style={{
                                    color: "var(--bs-primary,#c8a96e)",
                                    fontSize: "0.78rem", fontWeight: 700,
                                    textTransform: "uppercase", letterSpacing: "0.15em",
                                }}>
                                    Meet The Experts
                                </span>
                            </div>
                            <h2 style={{
                                color: "#111", fontWeight: 900, margin: 0,
                                fontSize: "clamp(2rem,4.5vw,3.5rem)",
                                lineHeight: 1.1, letterSpacing: "-0.02em",
                            }}>
                                The Brilliant Minds<br />
                                <span style={{
                                    WebkitTextStroke: "1px rgba(0,0,0,0.2)",
                                    color: "transparent",
                                }}>
                                    Behind Every Build
                                </span>
                            </h2>
                        </motion.div>
                    </div>
                    <div className="col-lg-4">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                        >
                            <p style={{ color: "rgba(0,0,0,0.5)", lineHeight: 1.8, marginBottom: 24, fontSize: "0.95rem" }}>
                                Our architects, engineers, designers and finishing specialists
                                collaborate to deliver spaces that exceed expectations.
                            </p>
                            <Link href="/team" style={{
                                display: "inline-flex", alignItems: "center", gap: 10,
                                color: "#111", fontWeight: 700, fontSize: "0.82rem",
                                textDecoration: "none", textTransform: "uppercase",
                                letterSpacing: "0.1em", padding: "12px 24px",
                                border: "1px solid rgba(0,0,0,0.15)",
                                borderRadius: 8,
                            }}>
                                All Team Members
                                <i className="fa-solid fa-arrow-right icon-arrow-corner" />
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* ── ROW 1: featured + 2 cards ── */}
                <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 20, marginBottom: 20 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 60, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
                    >
                        <TeamCard data={teams[0]} featured={true} />
                    </motion.div>
                    {[teams[1], teams[2]].map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 60, scale: 0.95 }}
                            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 + i * 0.12 }}
                        >
                            <TeamCard data={member} />
                        </motion.div>
                    ))}
                </div>

                {/* ── ROW 2: 3 cards + join card ── */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 20 }}>
                    {[teams[3], teams[4], teams[5]].map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 60, scale: 0.95 }}
                            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 + i * 0.1 }}
                        >
                            <TeamCard data={member} />
                        </motion.div>
                    ))}

                    {/* join card */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.7 }}
                    >
                        <motion.div
                            whileHover={{ y: -8, borderColor: "rgba(200,169,110,0.9)", boxShadow: "0 20px 60px rgba(200,169,110,0.15)" }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            style={{
                                borderRadius: 16,
                                border: "1.5px dashed rgba(200,169,110,0.4)",
                                display: "flex", flexDirection: "column",
                                alignItems: "center", justifyContent: "center",
                                textAlign: "center", padding: "32px 24px",
                                aspectRatio: "3/4",
                                background: "rgba(200,169,110,0.04)",
                                cursor: "pointer",
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            <div style={{
                                position: "absolute", inset: 0,
                                background: "radial-gradient(circle at 50% 50%, rgba(200,169,110,0.08) 0%, transparent 70%)",
                            }} />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                style={{
                                    width: 70, height: 70, borderRadius: "50%",
                                    border: "1px dashed rgba(200,169,110,0.5)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    marginBottom: 20, position: "relative", zIndex: 1,
                                }}
                            >
                                <i className="fa-solid fa-plus" style={{ color: "var(--bs-primary,#c8a96e)", fontSize: 22 }} />
                            </motion.div>
                            <h4 style={{ color: "#111", fontWeight: 800, fontSize: "1rem", marginBottom: 10, position: "relative", zIndex: 1 }}>
                                Join Our Team
                            </h4>
                            <p style={{ color: "rgba(0,0,0,0.45)", fontSize: "0.8rem", lineHeight: 1.7, marginBottom: 24, position: "relative", zIndex: 1 }}>
                                We&apos;re hiring talented professionals to grow with us.
                            </p>
                            <Link href="/contact" style={{
                                display: "inline-flex", alignItems: "center", gap: 8,
                                background: "var(--bs-primary,#c8a96e)",
                                color: "#fff", padding: "10px 20px",
                                borderRadius: 8, fontSize: "0.78rem",
                                fontWeight: 700, textDecoration: "none",
                                textTransform: "uppercase", letterSpacing: "0.06em",
                                position: "relative", zIndex: 1,
                            }}>
                                Apply Now <i className="fa-solid fa-arrow-right icon-arrow-corner" />
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>

                {/* ── STATS BAR ── */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.85 }}
                    style={{
                        marginTop: 80,
                        display: "grid", gridTemplateColumns: "repeat(4,1fr)",
                        borderRadius: 20, overflow: "hidden",
                        border: "1px solid rgba(0,0,0,0.07)",
                        background: "#fff",
                        boxShadow: "0 4px 40px rgba(0,0,0,0.06)",
                    }}
                >
                    {stats.map((s, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ background: "rgba(200,169,110,0.07)" }}
                            transition={{ duration: 0.3 }}
                            style={{
                                padding: "40px 24px",
                                textAlign: "center",
                                borderRight: i < 3 ? "1px solid rgba(0,0,0,0.07)" : "none",
                                position: "relative",
                            }}
                        >
                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={isInView ? { scaleX: 1 } : {}}
                                transition={{ duration: 0.6, delay: 1 + i * 0.1 }}
                                style={{
                                    position: "absolute", top: 0, left: "20%", right: "20%",
                                    height: 2,
                                    background: "linear-gradient(90deg, transparent, #c8a96e, transparent)",
                                    transformOrigin: "center",
                                }}
                            />
                            <i className={`fa-solid ${s.icon}`} style={{
                                color: "var(--bs-primary,#c8a96e)",
                                fontSize: 24, marginBottom: 14, display: "block",
                            }} />
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.5, delay: 0.9 + i * 0.1, type: "spring" }}
                                style={{
                                    color: "#111", fontWeight: 900,
                                    fontSize: "clamp(1.8rem,3vw,2.4rem)",
                                    lineHeight: 1, letterSpacing: "-0.02em",
                                }}
                            >
                                {s.count}
                            </motion.div>
                            <div style={{
                                color: "rgba(0,0,0,0.4)",
                                fontSize: "0.72rem", marginTop: 8,
                                textTransform: "uppercase", letterSpacing: "0.1em",
                            }}>
                                {s.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
