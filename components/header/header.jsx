"use client";
import Link from "next/link";
import React from "react";
import Navigation from "./ui/navigation";
import Cart from "./ui/cart";
import useSticky from "@/hooks/useSticky";
import Image from "next/image";
import HamburgerBtn from "./ui/hamburger-btn";

function PhoneBtn() {
    return (
        <a
            href="tel:+0123456789"
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 18px 9px 10px",
                border: "1px solid rgba(200,169,110,0.35)",
                background: "rgba(200,169,110,0.06)",
                textDecoration: "none",
                transition: "border-color .25s, background .25s",
                position: "relative",
            }}
            onMouseEnter={e => {
                e.currentTarget.style.borderColor = "#c8a96e";
                e.currentTarget.style.background = "rgba(200,169,110,0.14)";
            }}
            onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(200,169,110,0.35)";
                e.currentTarget.style.background = "rgba(200,169,110,0.06)";
            }}
        >
            {/* icon circle with pulse */}
            <span style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{
                    position: "absolute",
                    width: 32, height: 32,
                    borderRadius: "50%",
                    border: "1px solid rgba(200,169,110,0.5)",
                    animation: "hdr-pulse 1.8s ease-out infinite",
                }} />
                <span style={{
                    width: 28, height: 28,
                    borderRadius: "50%",
                    background: "#c8a96e",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                }}>
                    <i className="fa-solid fa-phone" style={{ color: "#0d0d0d", fontSize: 11 }} />
                </span>
            </span>
            {/* text */}
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>Call Us</span>
                <span style={{ color: "#fff", fontSize: 13, fontWeight: 600, letterSpacing: 0.3 }}>+123 456 789</span>
            </span>
            <style>{`
                @keyframes hdr-pulse {
                    0%   { transform: scale(1);   opacity: 0.8; }
                    70%  { transform: scale(1.9); opacity: 0; }
                    100% { transform: scale(1.9); opacity: 0; }
                }
            `}</style>
        </a>
    );
}

export default function Header() {
    // sticky header
    const scrolling = useSticky(50);
    const sticky = useSticky(650);

    return (
        <header
            className={`site-header site-header--sticky site-header--black site-header--menu-left  ${
                scrolling ? "scrolling" : ""
            } ${sticky ? "reveal-header" : ""}`}
        >
            <div>
                <nav className="navbar site-navbar">
                    <div className="brand">
                        <Link href="/" className="brand-link">
                            <Image
                                height={26}
                                width={149}
                                className="brand-logo"
                                src="./image/logo.svg"
                                alt="logo"
                            />
                        </Link>
                    </div>
                    <div className="menu-block-wrapper ">
                        <div className="menu-overlay" />
                        <nav className="menu-block">
                            
                            {/* navigation menu start */}
                            <Navigation />
                            {/* navigation menu end */}
                        </nav>
                    </div>

                    {/* hamburger menu start */}
                    <HamburgerBtn />
                    {/* hamburger menu end */}

                    <div className="header-cta-btn-wrapper">
                        <div className="header-group-1" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <PhoneBtn />
                            <Cart />
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
}
