"use client";
import priceCalculation from "@/lib/price-calculation";
import { removeProduct } from "@/redux/features/products/productSlice";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function CartList() {
    const { products } = useSelector((state) => state.product);
    const dispatch = useDispatch();

    const removeCartHandler = (id) => {
        dispatch(removeProduct(id));
        toast.error("Product removed from cart");
    };

    return (
        <div className="sub-cart-menu" style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            right: 0,
            minWidth: 340,
            background: "rgba(10,10,10,0.97)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(200,169,110,0.18)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
            zIndex: 999,
            padding: 0,
            overflow: "hidden",
        }}>
            {/* header strip */}
            <div style={{
                padding: "14px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
                <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
                    Your Cart
                </span>
                <span style={{
                    background: "#c8a96e", color: "#0d0d0d",
                    fontSize: 10, fontWeight: 800,
                    padding: "2px 8px", letterSpacing: 1,
                }}>
                    {products.length} {products.length === 1 ? "item" : "items"}
                </span>
            </div>

            <div style={{ padding: "12px 20px", maxHeight: 320, overflowY: "auto" }}>
                {products.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "32px 0", color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
                        <i className="fa-solid fa-bag-shopping" style={{ fontSize: 28, marginBottom: 10, display: "block", color: "rgba(200,169,110,0.3)" }} />
                        Your cart is empty
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {products.map((item, i) => (
                            <div key={i} style={{
                                display: "flex", alignItems: "center", gap: 14,
                                paddingBottom: 16,
                                borderBottom: i < products.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                            }}>
                                {/* image */}
                                <div style={{
                                    width: 60, height: 60, flexShrink: 0,
                                    overflow: "hidden", background: "#1a1a1a",
                                }}>
                                    <Image
                                        height={60} width={60}
                                        src={item.img} alt={item.title}
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                </div>
                                {/* info */}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ color: "#fff", fontSize: 13, fontWeight: 600, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                        {item.title}
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <span style={{ color: "#c8a96e", fontSize: 13, fontWeight: 700 }}>
                                            ${item.price.toFixed(2)}
                                        </span>
                                        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>
                                            × {item.qty}
                                        </span>
                                    </div>
                                </div>
                                {/* remove */}
                                <button
                                    onClick={() => removeCartHandler(item.id)}
                                    style={{
                                        background: "rgba(255,255,255,0.05)",
                                        border: "1px solid rgba(255,255,255,0.08)",
                                        width: 28, height: 28,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        cursor: "pointer", flexShrink: 0,
                                        transition: "background .2s, border-color .2s",
                                        color: "rgba(255,255,255,0.4)",
                                        fontSize: 10,
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(200,169,110,0.15)"; e.currentTarget.style.borderColor = "rgba(200,169,110,0.4)"; e.currentTarget.style.color = "#c8a96e"; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
                                >
                                    <i className="fa-solid fa-xmark" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* footer */}
            {products.length > 0 && (
                <div style={{
                    padding: "16px 20px",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    background: "rgba(255,255,255,0.02)",
                }}>
                    {/* total row */}
                    <div style={{
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                        marginBottom: 14,
                    }}>
                        <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>
                            Total
                        </span>
                        <span style={{ color: "#c8a96e", fontSize: 18, fontWeight: 800 }}>
                            ${priceCalculation(products).toFixed(2)}
                        </span>
                    </div>
                    {/* checkout btn */}
                    <Link
                        href="/cart"
                        style={{
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                            background: "#c8a96e", color: "#0d0d0d",
                            padding: "13px 18px",
                            fontWeight: 700, fontSize: 12,
                            letterSpacing: 2, textTransform: "uppercase",
                            textDecoration: "none",
                            transition: "background .25s",
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = "#b8945a"}
                        onMouseLeave={e => e.currentTarget.style.background = "#c8a96e"}
                    >
                        View Cart & Checkout
                        <i className="fa-solid fa-arrow-right" style={{ fontSize: 11 }} />
                    </Link>
                </div>
            )}
        </div>
    );
}
