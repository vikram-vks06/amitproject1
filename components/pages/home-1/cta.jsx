"use client";
import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
    { value: "320+", label: "Projects Done" },
    { value: "15+",  label: "Years Experience" },
    { value: "98%",  label: "Client Satisfaction" },
];

const CORNERS = ["--tl", "--tr", "--bl", "--br"];

export default function Cta() {
    const sectionRef = useRef(null);
    const bgRef      = useRef(null);
    const lineRef    = useRef(null);
    const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

    useEffect(() => {
        gsap.to(bgRef.current, {
            yPercent: 20, ease: "none",
            scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.fromTo(lineRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
        );
    }, []);

    return (
        <section ref={sectionRef} className="cta-1">
            <div ref={bgRef} className="cta-1__bg" />
            <div className="cta-1__glow" />

            {CORNERS.map((mod, i) => (
                <motion.div key={i}
                    className={`cta-1__corner cta-1__corner${mod}`}
                    initial={{ width: 0, height: 0 }}
                    animate={isInView ? { width: 60, height: 60 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
            ))}

            <div className="container cta-1__inner">

                <motion.div className="cta-1__eyebrow"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="cta-1__line" />
                    <span className="cta-1__label">Start Your Project</span>
                    <span className="cta-1__line" />
                </motion.div>

                <div className="cta-1__headline">
                    {["Let's Build", "Something", "Extraordinary"].map((word, i) => (
                        <div key={i} className="cta-1__headline-row">
                            <motion.h2
                                className={`cta-1__heading${i === 2 ? " cta-1__heading--gold" : ""}`}
                                initial={{ y: "100%" }}
                                animate={isInView ? { y: 0 } : {}}
                                transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {word}
                            </motion.h2>
                        </div>
                    ))}
                </div>

                <div className="cta-1__divider-wrap">
                    <div ref={lineRef} className="cta-1__divider" />
                </div>

                <motion.p className="cta-1__desc"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.7 }}
                >
                    From concept to completion — we craft spaces that inspire, endure, and exceed every expectation.
                </motion.p>

                <motion.div className="cta-1__btns"
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.85 }}
                >
                    <Link href="/contact" className="cta-1__btn-primary">
                        <span className="cta-1__btn-shine" />
                        Start Your Project
                        <i className="fa-solid fa-arrow-right" />
                    </Link>
                    <Link href="/project" className="cta-1__btn-outline">
                        View Our Work
                        <i className="fa-solid fa-arrow-right" />
                    </Link>
                </motion.div>

                <div className="cta-1__stats">
                    {STATS.map((s, i) => (
                        <motion.div key={i} className="cta-1__stat"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 1.0 + i * 0.12 }}
                        >
                            <div className="cta-1__stat-value">{s.value}</div>
                            <div className="cta-1__stat-label">{s.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
