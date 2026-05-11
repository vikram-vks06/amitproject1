"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
    { value: "690+", label: "Projects Completed" },
    { value: "15+",  label: "Years Experience"   },
    { value: "174",  label: "Expert Team"         },
];

export default function Hero() {
    const sectionRef  = useRef(null);
    const bgRef       = useRef(null);
    const overlayRef  = useRef(null);
    const eyebrowRef  = useRef(null);
    const line1Ref    = useRef(null);
    const line2Ref    = useRef(null);
    const descRef     = useRef(null);
    const ctaRef      = useRef(null);
    const statsRef    = useRef(null);
    const imgWrapRef  = useRef(null);
    const imgRef      = useRef(null);
    const badgeRef    = useRef(null);
    const cardRef     = useRef(null);
    const scrollRef   = useRef(null);

    /* ── entrance timeline ── */
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.fromTo(bgRef.current,
                { scale: 1.12, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1.8 }, 0)

            .fromTo(overlayRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 1 }, 0.3)

            .fromTo(eyebrowRef.current,
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7 }, 0.7)

            // simple y + opacity — no yPercent so overflow:hidden not needed
            .fromTo(line1Ref.current,
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.85 }, 0.9)

            .fromTo(line2Ref.current,
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.85 }, 1.02)

            .fromTo(descRef.current,
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7 }, 1.3)

            .fromTo(ctaRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6 }, 1.5)

            .fromTo(statsRef.current?.children ?? [],
                { y: 28, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.55, stagger: 0.1 }, 1.65)

            // image wipe up
            .fromTo(imgWrapRef.current,
                { opacity: 0, y: 60 },
                { opacity: 1, y: 0, duration: 1.1, ease: "power4.out" }, 1.0)

            // floating badges after image
            .fromTo([badgeRef.current, cardRef.current],
                { opacity: 0, scale: 0.85 },
                { opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.4)" }, 1.8)

            .fromTo(scrollRef.current,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.6 }, 2.2);

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    /* ── ScrollTrigger parallax ── */
    useEffect(() => {
        const ctx = gsap.context(() => {

            // bg slow drift down
            gsap.to(bgRef.current, {
                yPercent: 18,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });

            // image panel moves up slightly
            gsap.to(imgRef.current, {
                yPercent: -10,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.5,
                },
            });

            // left text block drifts up (no overflow clip needed — just y)
            gsap.to(".hero-text-block", {
                y: -40,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            // fade out whole section content as user scrolls away
            gsap.to(".hero-content-inner", {
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "40% top",
                    end: "bottom top",
                    scrub: true,
                },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    /* ── scroll indicator bounce ── */
    useEffect(() => {
        if (!scrollRef.current) return;
        gsap.to(scrollRef.current, {
            y: 8, repeat: -1, yoyo: true,
            duration: 1.2, ease: "sine.inOut",
        });
    }, []);

    /* ── magnetic CTA ── */
    const handleMagnet = (e) => {
        const btn = e.currentTarget;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: "power2.out" });
    };
    const resetMagnet = (e) => {
        gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.5)" });
    };

    return (
        <section
            ref={sectionRef}
            style={{
                position: "relative",
                minHeight: "100vh",
                background: "#0d0d0d",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* ── Background ── */}
            <div ref={bgRef} style={{ position: "absolute", inset: 0, willChange: "transform" }}>
                <img
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=85"
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
            </div>

            {/* ── Overlay ── */}
            <div ref={overlayRef} style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(110deg, rgba(0,0,0,0.93) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.35) 100%)",
            }} />

            {/* ── Gold top line ── */}
            <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 2, zIndex: 4,
                background: "linear-gradient(90deg, transparent, #c8a96e 40%, #c8a96e 60%, transparent)",
                opacity: 0.7,
            }} />

            {/* ── Main content ── */}
            <div
                className="hero-content-inner"
                style={{
                    position: "relative", zIndex: 2,
                    flex: 1, display: "flex", flexDirection: "column", justifyContent: "center",
                    paddingTop: "clamp(120px, 18vh, 220px)",
                    paddingBottom: 80,
                }}
            >
                <div className="container">
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "60px 80px",
                        alignItems: "center",
                    }}>

                        {/* ── LEFT ── */}
                        <div className="hero-text-block">

                            {/* eyebrow */}
                            <div ref={eyebrowRef} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
                                <span style={{ width: 40, height: 1, background: "#c8a96e", display: "inline-block", flexShrink: 0 }} />
                                <span style={{ color: "#c8a96e", fontSize: 12, letterSpacing: 4, textTransform: "uppercase", fontWeight: 600 }}>
                                    Architecture & Design
                                </span>
                            </div>

                            {/* headline — NO overflow:hidden wrappers */}
                            <h1 style={{ margin: "0 0 28px", lineHeight: 1.08 }}>
                                <div
                                    ref={line1Ref}
                                    style={{
                                        color: "#fff",
                                        fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
                                        fontWeight: 800, letterSpacing: -1,
                                        display: "block", marginBottom: 4,
                                    }}
                                >
                                    Creating Spaces
                                </div>
                                <div
                                    ref={line2Ref}
                                    style={{
                                        color: "#c8a96e",
                                        fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
                                        fontWeight: 800, letterSpacing: -1,
                                        display: "block",
                                    }}
                                >
                                    That Inspire
                                </div>
                            </h1>

                            {/* description */}
                            <p ref={descRef} style={{
                                color: "rgba(255,255,255,0.55)",
                                fontSize: "clamp(0.95rem, 1.4vw, 1.1rem)",
                                lineHeight: 1.8, maxWidth: 440, marginBottom: 44,
                            }}>
                                From structural construction to interior finishing and decoration — we deliver complete turnkey solutions that transform your vision into reality.
                            </p>

                            {/* CTAs */}
                            <div ref={ctaRef} style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                                <Link
                                    href="/contact"
                                    onMouseMove={handleMagnet}
                                    onMouseLeave={resetMagnet}
                                    style={{
                                        display: "inline-flex", alignItems: "center", gap: 12,
                                        background: "#c8a96e", color: "#0d0d0d",
                                        padding: "17px 38px", fontWeight: 800,
                                        fontSize: 13, letterSpacing: 2,
                                        textTransform: "uppercase", textDecoration: "none",
                                        transition: "background .25s, box-shadow .25s",
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = "#b8945a";
                                        e.currentTarget.style.boxShadow = "0 8px 32px rgba(200,169,110,0.4)";
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = "#c8a96e";
                                        e.currentTarget.style.boxShadow = "none";
                                        resetMagnet(e);
                                    }}
                                >
                                    Start Your Project
                                    <i className="fa-solid fa-arrow-right" />
                                </Link>
                                <Link
                                    href="/portfolio"
                                    style={{
                                        display: "inline-flex", alignItems: "center", gap: 12,
                                        border: "1px solid rgba(255,255,255,0.2)", color: "#fff",
                                        padding: "17px 38px", fontWeight: 600,
                                        fontSize: 13, letterSpacing: 2,
                                        textTransform: "uppercase", textDecoration: "none",
                                        transition: "border-color .25s, color .25s, background .25s",
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.borderColor = "#c8a96e";
                                        e.currentTarget.style.color = "#c8a96e";
                                        e.currentTarget.style.background = "rgba(200,169,110,0.06)";
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                                        e.currentTarget.style.color = "#fff";
                                        e.currentTarget.style.background = "transparent";
                                    }}
                                >
                                    View Portfolio
                                </Link>
                            </div>

                            {/* stats */}
                            <div ref={statsRef} style={{
                                display: "flex", gap: 0,
                                marginTop: 56, paddingTop: 36,
                                borderTop: "1px solid rgba(255,255,255,0.08)",
                            }}>
                                {STATS.map((s, i) => (
                                    <div key={i} style={{
                                        flex: 1,
                                        paddingRight: i < STATS.length - 1 ? 24 : 0,
                                        paddingLeft: i > 0 ? 24 : 0,
                                        borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
                                    }}>
                                        <div style={{ color: "#c8a96e", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, lineHeight: 1 }}>
                                            {s.value}
                                        </div>
                                        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 6, letterSpacing: 0.5 }}>
                                            {s.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ── RIGHT: image + floating elements ── */}
                        {/* Outer wrapper has NO overflow:hidden so badges are visible */}
                        <div ref={imgWrapRef} style={{
                            position: "relative",
                            /* padding creates space for the overflowing badges */
                            paddingTop: 32,
                            paddingBottom: 40,
                            paddingLeft: 24,
                            paddingRight: 60,
                        }}>
                            {/* image — overflow hidden only on this inner div */}
                            <div style={{ overflow: "hidden", position: "relative" }}>
                                <img
                                    ref={imgRef}
                                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85"
                                    alt="Architecture"
                                    style={{
                                        width: "100%",
                                        height: "clamp(380px, 52vh, 580px)",
                                        objectFit: "cover",
                                        display: "block",
                                        willChange: "transform",
                                    }}
                                />
                                {/* inner gradient */}
                                <div style={{
                                    position: "absolute", inset: 0,
                                    background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)",
                                    pointerEvents: "none",
                                }} />
                            </div>

                            {/* ── Badge: 15+ Years — top-left of outer wrapper ── */}
                            <div ref={badgeRef} style={{
                                position: "absolute",
                                top: 0, left: 0,
                                background: "#c8a96e",
                                color: "#0d0d0d",
                                padding: "18px 22px",
                                boxShadow: "0 8px 32px rgba(200,169,110,0.45)",
                                zIndex: 3,
                                minWidth: 110,
                            }}>
                                <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1 }}>15+</div>
                                <div style={{
                                    fontSize: 11, fontWeight: 700,
                                    letterSpacing: 1.5, textTransform: "uppercase",
                                    marginTop: 6, lineHeight: 1.4,
                                }}>
                                    Years of<br />Excellence
                                </div>
                            </div>

                            {/* ── Card: Award Winning — bottom-right of outer wrapper ── */}
                            <div ref={cardRef} style={{
                                position: "absolute",
                                bottom: 0, right: 0,
                                background: "rgba(10,10,10,0.95)",
                                backdropFilter: "blur(16px)",
                                WebkitBackdropFilter: "blur(16px)",
                                border: "1px solid rgba(200,169,110,0.25)",
                                padding: "18px 22px",
                                display: "flex", alignItems: "center", gap: 14,
                                zIndex: 3,
                                minWidth: 210,
                            }}>
                                <div style={{
                                    width: 44, height: 44,
                                    background: "rgba(200,169,110,0.1)",
                                    border: "1px solid rgba(200,169,110,0.35)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    flexShrink: 0,
                                }}>
                                    <i className="fa-solid fa-award" style={{ color: "#c8a96e", fontSize: 18 }} />
                                </div>
                                <div>
                                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, lineHeight: 1.3 }}>
                                        Award Winning
                                    </div>
                                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 4 }}>
                                        Architecture Studio
                                    </div>
                                </div>
                            </div>

                            {/* ── Vertical label — right edge ── */}
                            <div style={{
                                position: "absolute",
                                right: 8, top: "50%",
                                transform: "translateY(-50%) rotate(90deg)",
                                color: "rgba(255,255,255,0.18)",
                                fontSize: 10, letterSpacing: 4,
                                textTransform: "uppercase", whiteSpace: "nowrap",
                                zIndex: 3,
                            }}>
                                Arcatec Studio — Est. 2009
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* ── Scroll indicator ── */}
            <div ref={scrollRef} style={{
                position: "absolute", bottom: 32, left: "50%",
                transform: "translateX(-50%)",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                zIndex: 4,
            }}>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, letterSpacing: 3, textTransform: "uppercase" }}>
                    Scroll
                </span>
                <div style={{
                    width: 1, height: 44,
                    background: "linear-gradient(to bottom, #c8a96e, transparent)",
                }} />
            </div>

            {/* ── Bottom gold line ── */}
            <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2, zIndex: 4,
                background: "linear-gradient(90deg, transparent, #c8a96e 40%, #c8a96e 60%, transparent)",
                opacity: 0.4,
            }} />

        </section>
    );
}
