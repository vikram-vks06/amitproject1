"use client";
import CartList from "./cart-list";
import { useSelector } from "react-redux";

export default function Cart() {
    const { products } = useSelector((state) => state.product);
    let total = 0;
    products.forEach((item) => { total += item.qty; });

    return (
        <div
            className="menu-link-item has-children"
            style={{ position: "relative" }}
        >
            {/* ── Cart trigger button ── */}
            <div
                className="menu-btn"
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "9px 18px 9px 10px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.04)",
                    cursor: "pointer",
                    transition: "border-color .25s, background .25s",
                    position: "relative",
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(200,169,110,0.4)";
                    e.currentTarget.style.background = "rgba(200,169,110,0.07)";
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
            >
                {/* icon + badge */}
                <span style={{ position: "relative", flexShrink: 0 }}>
                    <span style={{
                        width: 28, height: 28,
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.08)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                        <i className="fa-solid fa-bag-shopping" style={{ color: "#fff", fontSize: 12 }} />
                    </span>
                    {/* badge */}
                    {total > 0 && (
                        <span style={{
                            position: "absolute",
                            top: -6, right: -6,
                            width: 16, height: 16,
                            borderRadius: "50%",
                            background: "#c8a96e",
                            color: "#0d0d0d",
                            fontSize: 9, fontWeight: 800,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            lineHeight: 1,
                        }}>
                            {total}
                        </span>
                    )}
                </span>

                {/* label */}
                <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
                    <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>My</span>
                    <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>Cart</span>
                </span>

                {/* chevron */}
                <i className="fa-solid fa-chevron-down" style={{ color: "rgba(255,255,255,0.3)", fontSize: 9, marginLeft: 2 }} />
            </div>

            {/* ── Dropdown ── */}
            <CartList />
        </div>
    );
}
