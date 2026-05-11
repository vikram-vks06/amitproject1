"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const stats = [
    { count: "12+", label: "Years Experience" },
    { count: "850+", label: "Projects Completed" },
    { count: "320+", label: "Happy Clients" },
    { count: "45+", label: "Expert Team" },
];

const features = [
    { icon: "fa-building", text: "Full Building Construction" },
    { icon: "fa-paint-roller", text: "Interior Finishing & Decoration" },
    { icon: "fa-drafting-compass", text: "Architecture & 3D Planning" },
    { icon: "fa-house-chimney", text: "Flat & Home Renovation" },
];

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section
            className="about-section padding-top-140"
            ref={ref}
            style={{ paddingBottom: "140px" }}
        >
            <div className="container">
                <div
                    className="about-section__wrapper border-bottom"
                    style={{ paddingBottom: "140px" }}
                >
                    <div className="row align-items-center gutter-y-40">

                        {/* ── LEFT: image stack ── */}
                        <div className="col-xl-6 col-lg-6 col-md-10">
                            <div style={{ position: "relative", paddingBottom: "60px", paddingRight: "60px" }}>

                                {/* main image */}
                                <motion.div
                                    initial={{ opacity: 0, x: -60 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80"
                                        alt="construction"
                                        style={{ width: "100%", height: 420, objectFit: "cover", display: "block" }}
                                    />
                                </motion.div>

                                {/* floating small image */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
                                    style={{
                                        position: "absolute", bottom: 0, right: 0,
                                        width: "55%", borderRadius: 16, overflow: "hidden",
                                        boxShadow: "0 16px 48px rgba(0,0,0,0.18)",
                                        border: "5px solid #fff",
                                    }}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&q=80"
                                        alt="interior"
                                        style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}
                                    />
                                </motion.div>

                                {/* badge */}
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.6, delay: 0.5 }}
                                    style={{
                                        position: "absolute", top: 30, right: 0,
                                        background: "var(--bs-primary, #c8a96e)",
                                        color: "#fff", borderRadius: 12,
                                        padding: "18px 22px", textAlign: "center",
                                        boxShadow: "0 8px 24px rgba(200,169,110,0.4)",
                                        minWidth: 110,
                                    }}
                                >
                                    <div style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}>12+</div>
                                    <div style={{ fontSize: "0.78rem", fontWeight: 600, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Years of<br />Excellence</div>
                                </motion.div>
                            </div>
                        </div>

                        {/* ── RIGHT: content ── */}
                        <div className="col-xl-5 col-lg-6 col-md-10 offset-xl-1">

                            <motion.span
                                className="subtitle"
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                about company
                            </motion.span>

                            <motion.h2
                                className="content-title heading-md mb-32"
                                style={{ marginTop: 12 }}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            >
                                We Build, Finish &amp; Design Every Space With Passion
                            </motion.h2>

                            <motion.p
                                style={{ color: "#666", lineHeight: 1.8, marginBottom: 28 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                From laying the foundation to the final coat of paint, we deliver
                                complete construction and finishing solutions for flats, homes and
                                commercial buildings. Our team of architects, engineers and
                                designers work together to bring your vision to life.
                            </motion.p>

                            {/* feature list */}
                            <motion.ul
                                style={{ listStyle: "none", padding: 0, margin: "0 0 32px", display: "flex", flexDirection: "column", gap: 14 }}
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ duration: 0.5, delay: 0.5 }}
                            >
                                {features.map((f, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                                        style={{ display: "flex", alignItems: "center", gap: 12 }}
                                    >
                                        <span style={{
                                            width: 36, height: 36, borderRadius: "50%",
                                            background: "rgba(200,169,110,0.15)",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            flexShrink: 0,
                                        }}>
                                            <i className={`fa-solid ${f.icon}`} style={{ color: "var(--bs-primary, #c8a96e)", fontSize: 14 }} />
                                        </span>
                                        <span style={{ fontWeight: 500, color: "#333" }}>{f.text}</span>
                                    </motion.li>
                                ))}
                            </motion.ul>

                            {/* stats */}
                            <motion.div
                                style={{
                                    display: "grid", gridTemplateColumns: "repeat(2, 1fr)",
                                    gap: 16, marginBottom: 36,
                                    padding: "24px", background: "#f8f6f3", borderRadius: 12,
                                }}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.7 }}
                            >
                                {stats.map((s, i) => (
                                    <div key={i} style={{ textAlign: "center" }}>
                                        <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--bs-primary, #c8a96e)", lineHeight: 1 }}>{s.count}</div>
                                        <div style={{ fontSize: "0.8rem", color: "#888", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.04em" }}>{s.label}</div>
                                    </div>
                                ))}
                            </motion.div>

                            {/* CTA */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.9 }}
                            >
                                <Link href="/about" className="btn btn-primary hvr-fill-black">
                                    Discover Our Story
                                    <i className="fa-solid fa-arrow-right icon-arrow-corner" />
                                </Link>
                            </motion.div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
