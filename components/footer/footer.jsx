"use client";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const col2Links = [
    { label: "Building Construction", url: "/" },
    { label: "Interior Finishing", url: "/" },
    { label: "Interior Design", url: "/" },
    { label: "Flat & Home Renovation", url: "/" },
    { label: "Decoration & Styling", url: "/" },
    { label: "Architecture & Planning", url: "/" },
];

const col3Links = [
    { label: "About Us", url: "/" },
    { label: "Our Projects", url: "/" },
    { label: "Meet the Team", url: "/" },
    { label: "Pricing Plans", url: "/" },
    { label: "Career", url: "/" },
    { label: "Contact Us", url: "/" },
];

const socials = [
    { icon: "fa-brands fa-facebook-f", url: "/", label: "Facebook" },
    { icon: "fa-brands fa-instagram", url: "/", label: "Instagram" },
    { icon: "fa-brands fa-linkedin-in", url: "/", label: "LinkedIn" },
    { icon: "fa-brands fa-youtube", url: "/", label: "YouTube" },
    { icon: "fa-brands fa-x-twitter", url: "/", label: "X" },
];

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Footer() {
    const year = new Date().getFullYear();
    const lineRef = useRef(null);
    const lineInView = useInView(lineRef, { once: true, margin: "-60px" });

    return (
        <footer style={{ background: "#0d0d0d", color: "#ccc", fontFamily: "inherit" }}>

            {/* ── CTA STRIP ── */}
            <div style={{
                background: "linear-gradient(100deg, #111 0%, #1a1508 50%, #111 100%)",
                borderTop: "1px solid rgba(200,169,110,0.15)",
                borderBottom: "1px solid rgba(200,169,110,0.15)",
                padding: "80px 0",
            }}>
                <div className="container">
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 32 }}>
                        <motion.div {...fadeUp(0)} style={{ maxWidth: 560 }}>
                            <p style={{ color: "#c8a96e", fontSize: 13, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>
                                Ready to start?
                            </p>
                            <h2 style={{ color: "#fff", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 700, lineHeight: 1.15, margin: 0 }}>
                                Let&apos;s Build Something <br />
                                <span style={{ color: "#c8a96e" }}>Extraordinary Together</span>
                            </h2>
                        </motion.div>
                        <motion.div {...fadeUp(0.15)} style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                            <Link href="/" style={{
                                display: "inline-flex", alignItems: "center", gap: 10,
                                background: "#c8a96e", color: "#0d0d0d",
                                padding: "16px 36px", fontWeight: 700, fontSize: 14,
                                letterSpacing: 1.5, textTransform: "uppercase", textDecoration: "none",
                                transition: "background .25s",
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = "#b8945a"}
                                onMouseLeave={e => e.currentTarget.style.background = "#c8a96e"}
                            >
                                Get Free Quote <i className="fa-solid fa-arrow-right" />
                            </Link>
                            <Link href="/" style={{
                                display: "inline-flex", alignItems: "center", gap: 10,
                                border: "1px solid rgba(200,169,110,0.4)", color: "#c8a96e",
                                padding: "16px 36px", fontWeight: 600, fontSize: 14,
                                letterSpacing: 1.5, textTransform: "uppercase", textDecoration: "none",
                                transition: "border-color .25s, color .25s",
                            }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.color = "#fff"; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(200,169,110,0.4)"; e.currentTarget.style.color = "#c8a96e"; }}
                            >
                                View Projects
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ── MAIN GRID ── */}
            <div style={{ padding: "90px 0 60px" }}>
                <div className="container">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "48px 40px" }}>

                        {/* Brand */}
                        <motion.div {...fadeUp(0)}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
                                <img src="/image/arcatec.svg" alt="Arcatec" style={{ height: 40, width: "auto" }} />
                                <span style={{ color: "#fff", fontSize: 26, fontWeight: 600, letterSpacing: -0.5 }}>Arcatec</span>
                            </div>
                            <p style={{ fontSize: 15, lineHeight: 1.8, color: "rgba(255,255,255,0.45)", marginBottom: 32, maxWidth: 280 }}>
                                Complete turnkey solutions — from structural construction to interior finishing, design, and decoration.
                            </p>
                            {/* Contact pills */}
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                {[
                                    { icon: "fa-solid fa-phone", text: "+123 456 789" },
                                    { icon: "fa-solid fa-envelope", text: "admin@arcatec.com" },
                                    { icon: "fa-solid fa-location-dot", text: "498 Seventh Ave, New York, NY 10018" },
                                ].map(({ icon, text }) => (
                                    <div key={text} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                                        <i className={icon} style={{ color: "#c8a96e", marginTop: 3, width: 16, flexShrink: 0 }} />
                                        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{text}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Services */}
                        <motion.div {...fadeUp(0.1)}>
                            <h4 style={{ color: "#fff", fontSize: 13, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 28 }}>
                                Our Services
                            </h4>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                                {col2Links.map((item) => (
                                    <li key={item.label}>
                                        <Link href={item.url} style={{ color: "rgba(255,255,255,0.45)", fontSize: 15, textDecoration: "none", display: "flex", alignItems: "center", gap: 8, transition: "color .2s" }}
                                            onMouseEnter={e => e.currentTarget.style.color = "#c8a96e"}
                                            onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.45)"}
                                        >
                                            <span style={{ width: 16, height: 1, background: "#c8a96e", display: "inline-block", flexShrink: 0 }} />
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Company */}
                        <motion.div {...fadeUp(0.2)}>
                            <h4 style={{ color: "#fff", fontSize: 13, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 28 }}>
                                Company
                            </h4>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                                {col3Links.map((item) => (
                                    <li key={item.label}>
                                        <Link href={item.url} style={{ color: "rgba(255,255,255,0.45)", fontSize: 15, textDecoration: "none", display: "flex", alignItems: "center", gap: 8, transition: "color .2s" }}
                                            onMouseEnter={e => e.currentTarget.style.color = "#c8a96e"}
                                            onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.45)"}
                                        >
                                            <span style={{ width: 16, height: 1, background: "#c8a96e", display: "inline-block", flexShrink: 0 }} />
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Newsletter */}
                        <motion.div {...fadeUp(0.3)}>
                            <h4 style={{ color: "#fff", fontSize: 13, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>
                                Newsletter
                            </h4>
                            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, marginBottom: 24 }}>
                                Get project insights, design tips and exclusive offers straight to your inbox.
                            </p>
                            <form onSubmit={e => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    style={{
                                        background: "rgba(255,255,255,0.05)",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        color: "#fff",
                                        padding: "14px 18px",
                                        fontSize: 14,
                                        outline: "none",
                                        width: "100%",
                                        transition: "border-color .2s",
                                    }}
                                    onFocus={e => e.target.style.borderColor = "#c8a96e"}
                                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                                />
                                <button type="submit" style={{
                                    background: "#c8a96e", color: "#0d0d0d",
                                    border: "none", padding: "14px 24px",
                                    fontWeight: 700, fontSize: 13, letterSpacing: 2,
                                    textTransform: "uppercase", cursor: "pointer",
                                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                                    transition: "background .25s",
                                }}
                                    onMouseEnter={e => e.currentTarget.style.background = "#b8945a"}
                                    onMouseLeave={e => e.currentTarget.style.background = "#c8a96e"}
                                >
                                    Subscribe <i className="fa-solid fa-arrow-right" />
                                </button>
                            </form>
                            {/* Stats mini row */}
                            <div style={{ display: "flex", gap: 24, marginTop: 36, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                                {[["690+", "Projects"], ["15+", "Years"], ["174", "Experts"]].map(([num, lbl]) => (
                                    <div key={lbl}>
                                        <div style={{ color: "#c8a96e", fontSize: 22, fontWeight: 700, lineHeight: 1 }}>{num}</div>
                                        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginTop: 4 }}>{lbl}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>

            {/* ── ANIMATED DIVIDER ── */}
            <div ref={lineRef} style={{ padding: "0 0 0", overflow: "hidden" }}>
                <div className="container">
                    <div style={{ position: "relative", height: 1, background: "rgba(255,255,255,0.06)" }}>
                        <motion.div
                            style={{ position: "absolute", top: 0, left: 0, height: "100%", background: "linear-gradient(90deg, transparent, #c8a96e, transparent)" }}
                            initial={{ width: "0%" }}
                            animate={lineInView ? { width: "100%" } : { width: "0%" }}
                            transition={{ duration: 1.4, ease: "easeInOut" }}
                        />
                    </div>
                </div>
            </div>

            {/* ── COPYRIGHT BAR ── */}
            <div style={{ padding: "28px 0" }}>
                <div className="container">
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
                        <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.3)" }}>
                            © {year} <span style={{ color: "#c8a96e" }}>Arcatec</span>. All rights reserved.
                        </p>
                        {/* Social icons */}
                        <div style={{ display: "flex", gap: 8 }}>
                            {socials.map(({ icon, url, label }) => (
                                <Link key={label} href={url} aria-label={label} style={{
                                    width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center",
                                    border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)",
                                    fontSize: 14, textDecoration: "none", transition: "border-color .2s, color .2s, background .2s",
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.color = "#c8a96e"; e.currentTarget.style.background = "rgba(200,169,110,0.08)"; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; e.currentTarget.style.background = "transparent"; }}
                                >
                                    <i className={icon} />
                                </Link>
                            ))}
                        </div>
                        <div style={{ display: "flex", gap: 24 }}>
                            {["Privacy Policy", "Terms of Use", "Sitemap"].map(lbl => (
                                <Link key={lbl} href="/" style={{ fontSize: 13, color: "rgba(255,255,255,0.25)", textDecoration: "none", transition: "color .2s" }}
                                    onMouseEnter={e => e.currentTarget.style.color = "#c8a96e"}
                                    onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.25)"}
                                >
                                    {lbl}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </footer>
    );
}
