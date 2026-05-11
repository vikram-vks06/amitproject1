"use client";
import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BADGES = [
    { icon: "fa-award",         text: "Award Winning",       style: { top: "12%",    left: "6%"  } },
    { icon: "fa-shield-halved", text: "Trusted & Certified", style: { top: "15%",    right: "6%" } },
    { icon: "fa-star",          text: "5-Star Rated",        style: { bottom: "18%", left: "5%"  } },
];

export default function Cta() {
    const sectionRef = useRef(null);
    const bgRef      = useRef(null);
    const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

    useEffect(() => {
        gsap.to(bgRef.current, {
            yPercent: 15, ease: "none",
            scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: true },
        });
    }, []);

    return (
        <section ref={sectionRef} className="cta-3">
            <div ref={bgRef} className="cta-3__bg" />
            <div className="cta-3__overlay" />
            <div className="cta-3__vignette" />

            {BADGES.map((b, i) => (
                <motion.div key={i} className="cta-3__badge"
                    style={b.style}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                >
                    <i className={`fa-solid ${b.icon}`} />
                    <span>{b.text}</span>
                </motion.div>
            ))}

            <div className="container cta-3__inner">

                <motion.div className="cta-3__eyebrow"
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <motion.span className="cta-3__eyebrow-line"
                        initial={{ scaleX: 0 }}
                        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    />
                    <span className="cta-3__label">Get a Free Consultation</span>
                    <motion.span className="cta-3__eyebrow-line"
                        initial={{ scaleX: 0 }}
                        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    />
                </motion.div>

                {["Let's make", "something great", "together"].map((line, i) => (
                    <div key={i} className="cta-3__headline-row">
                        <motion.h2
                            className={`cta-3__heading${i === 2 ? " cta-3__heading--gold" : ""}`}
                            initial={{ y: "110%" }}
                            animate={isInView ? { y: 0 } : {}}
                            transition={{ duration: 0.85, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {line}
                        </motion.h2>
                    </div>
                ))}

                <motion.div className="cta-3__divider"
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
                />

                <motion.p className="cta-3__desc"
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.75 }}
                >
                    From concept to completion — we craft spaces that inspire, endure, and exceed every expectation.
                </motion.p>

                <motion.div className="cta-3__btns"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.9 }}
                >
                    <Link href="/contact" className="cta-3__btn-primary">
                        Build a Project with Us
                        <i className="fa-solid fa-arrow-right" />
                    </Link>
                    <Link href="/project" className="cta-3__btn-outline">
                        View Our Work
                        <i className="fa-solid fa-arrow-right" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
