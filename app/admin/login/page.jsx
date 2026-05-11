"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
    const router = useRouter();
    const [form, setForm]       = useState({ email: "", password: "" });
    const [error, setError]     = useState("");
    const [loading, setLoading] = useState(false);
    const [showPw, setShowPw]   = useState(false);

    const handle = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
        setLoading(true);
        await new Promise(r => setTimeout(r, 800));
        if (form.email === "admin@arcatec.com" && form.password === "admin123") {
            localStorage.setItem("arcatec_admin", "1");
            router.push("/admin");
        } else {
            setError("Invalid email or password.");
            setLoading(false);
        }
    };

    const field = {
        width: "100%", background: "#fafafa",
        border: "1px solid #e5e7eb", color: "#111",
        fontSize: 14, padding: "12px 14px", outline: "none",
        fontFamily: "inherit", transition: "border-color .2s",
        boxSizing: "border-box",
    };

    return (
        <div style={{
            minHeight: "100vh", background: "#f5f5f5",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: 20, fontFamily: "var(--space-grotesk, sans-serif)",
        }}>
            {/* gold top line */}
            <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg,transparent,#c8a96e 40%,#c8a96e 60%,transparent)" }} />

            <div style={{
                width: "100%", maxWidth: 420,
                background: "#fff",
                border: "1px solid #e5e7eb",
                boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
                padding: "44px 36px",
            }}>
                {/* logo */}
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                        <img src="/image/arcatec.svg" alt="logo" style={{ height: 30, filter: "brightness(0)" }} />
                        <span style={{ color: "#111", fontSize: 20, fontWeight: 700 }}>Arcatec</span>
                    </div>
                    <div style={{ width: 36, height: 2, background: "#c8a96e", margin: "0 auto 14px" }} />
                    <h2 style={{ color: "#111", fontSize: 18, fontWeight: 700, margin: "0 0 5px" }}>Admin Portal</h2>
                    <p style={{ color: "#aaa", fontSize: 13, margin: 0 }}>Sign in to manage your content</p>
                </div>

                {/* demo hint */}
                <div style={{
                    background: "rgba(200,169,110,0.07)", border: "1px solid rgba(200,169,110,0.25)",
                    padding: "9px 13px", marginBottom: 22, fontSize: 12,
                    color: "#a07840", display: "flex", gap: 8, alignItems: "flex-start",
                }}>
                    <i className="fa-solid fa-circle-info" style={{ marginTop: 1, flexShrink: 0 }} />
                    <span>Demo: <strong>admin@arcatec.com</strong> / <strong>admin123</strong></span>
                </div>

                <form onSubmit={submit}>
                    <div style={{ marginBottom: 14 }}>
                        <label style={{ display: "block", color: "#555", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 7, fontWeight: 600 }}>
                            Email Address
                        </label>
                        <div style={{ position: "relative" }}>
                            <i className="fa-solid fa-envelope" style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "#ccc", fontSize: 13 }} />
                            <input
                                type="email" value={form.email} onChange={handle("email")}
                                placeholder="admin@arcatec.com"
                                style={{ ...field, paddingLeft: 38 }}
                                onFocus={e => e.target.style.borderColor = "#c8a96e"}
                                onBlur={e => e.target.style.borderColor = "#e5e7eb"}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: 22 }}>
                        <label style={{ display: "block", color: "#555", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 7, fontWeight: 600 }}>
                            Password
                        </label>
                        <div style={{ position: "relative" }}>
                            <i className="fa-solid fa-lock" style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "#ccc", fontSize: 13 }} />
                            <input
                                type={showPw ? "text" : "password"} value={form.password} onChange={handle("password")}
                                placeholder="••••••••"
                                style={{ ...field, paddingLeft: 38, paddingRight: 42 }}
                                onFocus={e => e.target.style.borderColor = "#c8a96e"}
                                onBlur={e => e.target.style.borderColor = "#e5e7eb"}
                            />
                            <button type="button" onClick={() => setShowPw(!showPw)} style={{
                                position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)",
                                background: "none", border: "none", cursor: "pointer",
                                color: "#bbb", fontSize: 13, padding: 0,
                            }}>
                                <i className={`fa-solid fa-eye${showPw ? "-slash" : ""}`} />
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div style={{
                            background: "#fee2e2", border: "1px solid #fca5a5",
                            color: "#dc2626", fontSize: 13, padding: "9px 13px", marginBottom: 18,
                            display: "flex", gap: 8, alignItems: "center",
                        }}>
                            <i className="fa-solid fa-circle-exclamation" />
                            {error}
                        </div>
                    )}

                    <button type="submit" disabled={loading} style={{
                        width: "100%", background: "#c8a96e", color: "#fff",
                        border: "none", padding: "13px", fontWeight: 700,
                        fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase",
                        cursor: loading ? "not-allowed" : "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
                        opacity: loading ? 0.8 : 1, transition: "background .2s",
                    }}
                        onMouseEnter={e => { if (!loading) e.currentTarget.style.background = "#b8945a"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "#c8a96e"; }}
                    >
                        {loading
                            ? <><i className="fa-solid fa-spinner fa-spin" /> Signing in...</>
                            : <><i className="fa-solid fa-right-to-bracket" /> Sign In</>
                        }
                    </button>
                </form>

                <p style={{ textAlign: "center", color: "#ccc", fontSize: 12, marginTop: 26, marginBottom: 0 }}>
                    © {new Date().getFullYear()} Arcatec Admin Panel
                </p>
            </div>
        </div>
    );
}
