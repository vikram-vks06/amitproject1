"use client";
import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Cta() {
    const sectionRef = useRef(null);
    const bgRef      = useRef(null);
    const btnRef     = useRef(null);
    const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

    useEffect(() => {
        gsap.to(bgRef.current, {
            yPercent: 18, ease: "none",
            scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: true },
        });

        const btn = btnRef.current;
        if (!btn) return;
        const onMove = (e) => {
            const r = btn.getBoundingClientRect();
            gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: "power2.out" });
        };
        const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" });
        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        return () => { btn.removeEventListener("mousemove", onMove); btn.removeEventListener("mouseleave", onLeave); };
    }, []);

    return (
        <section ref={sectionRef} className="cta-2">
            <div ref={bgRef} className="cta-2__bg" />
            <div className="cta-2__glow" />

            <div className="container cta-2__inner">
                <div className="cta-2__grid">

                    <div>
                        <motion.div className="cta-2__eyebrow"
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="cta-2__line" />
                            <span className="cta-2__label">Ready to Begin?</span>
                        </motion.div>

                        <div className="cta-2__headline-wrap">
                            {["Let's make", "something great", "together."].map((line, i) => (
                                <div key={i} className="cta-2__headline-row">
                                    <motion.h2
                                        className={`cta-2__heading${i === 2 ? " cta-2__heading--gold" : ""}`}
                                        initial={{ y: "100%" }}
                                        animate={isInView ? { y: 0 } : {}}
                                        transition={{ duration: 0.75, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        {line}
                                    </motion.h2>
                                </div>
                            ))}
                        </div>

                        <motion.p className="cta-2__desc"
                            initial={{ opacity: 0, y: 16 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.55 }}
                        >
                            Get a free consultation with our expert designers and engineers. We turn your vision into reality.
                        </motion.p>
                    </div>

                    <motion.div className="cta-2__right"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="cta-2__pulse-wrap">
                            {[1, 2, 3].map(n => (
                                <motion.div key={n} className="cta-2__pulse-ring"
                                    animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
                                    transition={{ duration: 2.5, delay: n * 0.7, repeat: Infinity, ease: "easeOut" }}
                                />
                            ))}
                            <a ref={btnRef} href="/contact" className="cta-2__circle-btn">
                                <i className="fa-solid fa-arrow-right" />
                                <span>Build<br />Project</span>
                            </a>
                        </div>

                        <motion.a href="tel:+123456789" className="cta-2__phone"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.9 }}
                        >
                            <i className="fa-solid fa-phone" />
                            +123 456 789
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
