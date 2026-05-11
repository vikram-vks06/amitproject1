"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function ProjectCard({ data, tall = false }) {
    const [hov, setHov] = useState(false);

    return (
        <Link
            href="/portfolio-details"
            style={{
                display: "block",
                position: "relative",
                overflow: "hidden",
                height: tall ? 560 : 400,
                cursor: "pointer",
                textDecoration: "none",
            }}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
        >
            {/* image */}
            <motion.img
                src={data.img}
                alt={data.filter}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                animate={{ scale: hov ? 1.07 : 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* base gradient */}
            <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.82) 35%, rgba(0,0,0,0.1) 100%)",
                transition: "opacity .4s",
                opacity: hov ? 1 : 0.7,
            }} />

            {/* top row: category + year */}
            <div style={{
                position: "absolute", top: 24, left: 24, right: 24,
                display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
                <motion.span
                    animate={{ opacity: hov ? 1 : 0, y: hov ? 0 : -8 }}
                    transition={{ duration: 0.3 }}
                    style={{
                        background: "#c8a96e", color: "#0d0d0d",
                        fontSize: 11, fontWeight: 700, letterSpacing: 2,
                        textTransform: "uppercase", padding: "5px 14px",
                    }}
                >
                    {data.filter}
                </motion.span>
                <motion.span
                    animate={{ opacity: hov ? 1 : 0, y: hov ? 0 : -8 }}
                    transition={{ duration: 0.3, delay: 0.05 }}
                    style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: 500 }}
                >
                    {data.year ?? "2023"}
                </motion.span>
            </div>

            {/* bottom content */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 28px 32px" }}>
                {/* gold line */}
                <motion.div
                    style={{ height: 2, background: "#c8a96e", marginBottom: 16, originX: 0 }}
                    animate={{ scaleX: hov ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                />

                <h3 style={{
                    color: "#fff", fontSize: "1.2rem", fontWeight: 700,
                    margin: "0 0 6px", lineHeight: 1.3,
                }}>
                    {data.title ?? "Architectural Project"}
                </h3>

                <AnimatePresence>
                    {hov && (
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 12 }}
                            transition={{ duration: 0.28 }}
                            style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 }}
                        >
                            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                                View Details
                            </span>
                            <span style={{
                                width: 38, height: 38, background: "#c8a96e",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                flexShrink: 0,
                            }}>
                                <i className="fa-solid fa-arrow-right" style={{ color: "#0d0d0d", fontSize: 13 }} />
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </Link>
    );
}
