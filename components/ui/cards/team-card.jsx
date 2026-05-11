"use client";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Link from "next/link";

const socials = [
    { icon: "fa-brands fa-linkedin-in", href: "/", label: "LinkedIn" },
    { icon: "fa-brands fa-twitter", href: "/", label: "Twitter" },
    { icon: "fa-brands fa-instagram", href: "/", label: "Instagram" },
];

export default function TeamCard({ data, featured = false }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

    function handleMouse(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    }
    function handleLeave() { x.set(0); y.set(0); }

    return (
        <motion.div
            onMouseMove={handleMouse}
            onMouseLeave={handleLeave}
            whileHover="hover"
            initial="rest"
            animate="rest"
            style={{
                rotateX, rotateY,
                transformStyle: "preserve-3d",
                perspective: 1000,
                borderRadius: featured ? 20 : 16,
                overflow: "hidden",
                position: "relative",
                cursor: "pointer",
                aspectRatio: featured ? "2/2.4" : "3/4",
                boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
            }}
        >
            {/* photo */}
            <motion.img
                src={data.img}
                alt={data.name}
                variants={{ rest: { scale: 1 }, hover: { scale: 1.1 } }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                    position: "absolute", inset: 0,
                    width: "100%", height: "100%",
                    objectFit: "cover", display: "block",
                }}
            />

            {/* permanent bottom gradient */}
            <div style={{
                position: "absolute", inset: 0, zIndex: 1,
                background: "linear-gradient(to top, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.4) 45%, transparent 75%)",
            }} />

            {/* glowing border on hover */}
            <motion.div
                variants={{
                    rest: { opacity: 0 },
                    hover: { opacity: 1 },
                }}
                transition={{ duration: 0.3 }}
                style={{
                    position: "absolute", inset: 0, zIndex: 2,
                    borderRadius: "inherit",
                    border: "1.5px solid rgba(200,169,110,0.7)",
                    boxShadow: "inset 0 0 30px rgba(200,169,110,0.08), 0 0 40px rgba(200,169,110,0.15)",
                    pointerEvents: "none",
                }}
            />

            {/* number tag top-left */}
            <motion.div
                variants={{ rest: { opacity: 0, x: -10 }, hover: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.3 }}
                style={{
                    position: "absolute", top: 18, left: 18, zIndex: 5,
                    fontWeight: 900, fontSize: "0.7rem",
                    color: "rgba(200,169,110,0.9)",
                    letterSpacing: "0.12em", textTransform: "uppercase",
                }}
            >
                {data.designation}
            </motion.div>

            {/* content bottom */}
            <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                padding: featured ? "32px 28px" : "22px 20px",
                zIndex: 4,
            }}>
                {/* name */}
                <motion.h3
                    variants={{ rest: { y: 0 }, hover: { y: -52 } }}
                    transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                        color: "#fff",
                        fontWeight: 800,
                        fontSize: featured ? "1.4rem" : "1rem",
                        marginBottom: 4,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        lineHeight: 1.2,
                    }}
                >
                    {data.name}
                </motion.h3>

                {/* gold line */}
                <motion.div
                    variants={{ rest: { y: 0, width: "40px" }, hover: { y: -52, width: "100%" } }}
                    transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                        height: 2,
                        background: "linear-gradient(90deg,#c8a96e,#a07840)",
                        borderRadius: 2,
                        marginBottom: 0,
                    }}
                />

                {/* hover reveal panel */}
                <motion.div
                    variants={{ rest: { opacity: 0, y: 20 }, hover: { opacity: 1, y: -44 } }}
                    transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
                    style={{ marginTop: 0 }}
                >
                    {/* bio */}
                    <p style={{
                        color: "rgba(255,255,255,0.65)",
                        fontSize: "0.78rem",
                        lineHeight: 1.65,
                        marginBottom: 14,
                        marginTop: 10,
                    }}>
                        {data.bio || "Expert professional delivering excellence in every project with years of industry experience."}
                    </p>

                    {/* socials + profile */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {socials.map((s, i) => (
                            <motion.a
                                key={i}
                                href={s.href}
                                whileHover={{ scale: 1.15, background: "rgba(200,169,110,1)" }}
                                transition={{ duration: 0.2 }}
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                    width: 30, height: 30, borderRadius: "50%",
                                    background: "rgba(255,255,255,0.1)",
                                    border: "1px solid rgba(255,255,255,0.15)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "#fff", fontSize: 11, textDecoration: "none",
                                }}
                            >
                                <i className={s.icon} />
                            </motion.a>
                        ))}
                        <Link
                            href="/team-details"
                            style={{
                                marginLeft: "auto",
                                display: "inline-flex", alignItems: "center", gap: 5,
                                color: "var(--bs-primary,#c8a96e)",
                                fontSize: "0.72rem", fontWeight: 700,
                                textDecoration: "none", textTransform: "uppercase",
                                letterSpacing: "0.07em",
                            }}
                        >
                            View Profile <i className="fa-solid fa-arrow-right" style={{ fontSize: 10 }} />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
