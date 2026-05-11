"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import classNames from "classnames";
import { philosophyProgress } from "@/data/site";

const values = [
    { icon: "fa-medal", title: "Quality First", desc: "We never compromise on materials or craftsmanship." },
    { icon: "fa-handshake", title: "Client Trust", desc: "Transparent process and honest communication always." },
    { icon: "fa-leaf", title: "Sustainability", desc: "Eco-conscious building practices in every project." },
    { icon: "fa-clock", title: "On-Time Delivery", desc: "We respect your time and always meet deadlines." },
];

export default function Philosophy({ style }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    const sectionClass = classNames("philosophy-section", {
        "padding-bottom-140": style === "home-1",
        "section-padding-140": style === "about",
    });

    return (
        <section className={sectionClass} ref={ref} style={{ background: "#fff", overflow: "hidden" }}>
            <div className="container">

                {/* ── top: heading centered ── */}
                <motion.div
                    style={{ textAlign: "center", marginBottom: 60 }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <span className="subtitle">our philosophy</span>
                    <h2 className="content-title heading-md text-black" style={{ marginTop: 10, marginBottom: 16 }}>
                        Built on Principles That Last
                    </h2>
                    <p style={{ maxWidth: 520, margin: "0 auto", color: "#777", lineHeight: 1.8 }}>
                        Every project we undertake is guided by a commitment to excellence,
                        integrity and innovation — from the first sketch to the final finish.
                    </p>
                </motion.div>

                {/* ── main split row ── */}
                <div className="row align-items-stretch gutter-y-40">

                    {/* LEFT: image panel */}
                    <div className="col-lg-5 col-md-10">
                        <motion.div
                            initial={{ opacity: 0, x: -60 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                            style={{
                                position: "relative",
                                borderRadius: 16,
                                overflow: "hidden",
                                height: "100%",
                                minHeight: 480,
                            }}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=80"
                                alt="philosophy"
                                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                            />
                            {/* dark gradient */}
                            <div style={{
                                position: "absolute", inset: 0,
                                background: "linear-gradient(to top, rgba(0,0,0,0.75) 30%, rgba(0,0,0,0.1) 100%)",
                            }} />

                            {/* quote overlay */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                style={{
                                    position: "absolute", bottom: 32, left: 32, right: 32,
                                    color: "#fff",
                                }}
                            >
                                <i className="fa-solid fa-quote-left" style={{ fontSize: 28, color: "var(--bs-primary,#c8a96e)", marginBottom: 12, display: "block" }} />
                                <p style={{ fontSize: "1.05rem", lineHeight: 1.7, marginBottom: 16, fontStyle: "italic" }}>
                                    &ldquo;We don&apos;t just build structures — we craft environments
                                    where people live, work and thrive.&rdquo;
                                </p>
                                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&q=80"
                                        alt="founder"
                                        style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", border: "2px solid var(--bs-primary,#c8a96e)" }}
                                    />
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>Ahmed Hassan</div>
                                        <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.7)" }}>Founder & CEO</div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* RIGHT: progress + values */}
                    <div className="col-lg-6 offset-lg-1 col-md-10">

                        {/* progress bars */}
                        <motion.div
                            initial={{ opacity: 0, x: 60 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            style={{ marginBottom: 48 }}
                        >
                            <h4 style={{ fontWeight: 700, marginBottom: 28, fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                                Our Expertise
                            </h4>
                            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                                {philosophyProgress.map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                                    >
                                        {/* label row */}
                                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                                            <span style={{ fontWeight: 600, fontSize: "0.92rem", color: "#333" }}>{item.label}</span>
                                            <span style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--bs-primary,#c8a96e)" }}>{item.value}%</span>
                                        </div>
                                        {/* track */}
                                        <div style={{
                                            height: 6, borderRadius: 99,
                                            background: "rgba(0,0,0,0.08)",
                                            overflow: "hidden",
                                        }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={isInView ? { width: `${item.value}%` } : {}}
                                                transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 + i * 0.12 }}
                                                style={{
                                                    height: "100%",
                                                    borderRadius: 99,
                                                    background: "linear-gradient(90deg, var(--bs-primary,#c8a96e), #a07840)",
                                                }}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* value cards 2x2 */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                            {values.map((v, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                                    whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.10)" }}
                                    style={{
                                        background: "#f8f6f3",
                                        borderRadius: 12,
                                        padding: "20px 18px",
                                        cursor: "default",
                                        transition: "box-shadow 0.3s",
                                    }}
                                >
                                    <div style={{
                                        width: 40, height: 40, borderRadius: "50%",
                                        background: "rgba(200,169,110,0.15)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        marginBottom: 12,
                                    }}>
                                        <i className={`fa-solid ${v.icon}`} style={{ color: "var(--bs-primary,#c8a96e)", fontSize: 15 }} />
                                    </div>
                                    <h5 style={{ fontWeight: 700, fontSize: "0.92rem", marginBottom: 6, color: "#222" }}>{v.title}</h5>
                                    <p style={{ fontSize: "0.82rem", color: "#888", lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
