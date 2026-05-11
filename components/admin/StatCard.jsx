export default function StatCard({ icon, label, value, change, color = "#c8a96e" }) {
    const up = change >= 0;
    return (
        <div style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            padding: "22px",
            display: "flex", flexDirection: "column", gap: 14,
            transition: "border-color .2s, box-shadow .2s",
            cursor: "default",
        }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#c8a96e"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.boxShadow = "none"; }}
        >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div style={{
                    width: 42, height: 42,
                    background: `${color}18`,
                    border: `1px solid ${color}40`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                    <i className={`fa-solid ${icon}`} style={{ color, fontSize: 17 }} />
                </div>
                <span style={{
                    fontSize: 11, fontWeight: 700, letterSpacing: 0.3,
                    color: up ? "#16a34a" : "#dc2626",
                    background: up ? "#dcfce7" : "#fee2e2",
                    padding: "3px 8px",
                }}>
                    {up ? "+" : ""}{change}%
                </span>
            </div>
            <div>
                <div style={{ color: "#111", fontSize: 26, fontWeight: 800, lineHeight: 1 }}>{value}</div>
                <div style={{ color: "#888", fontSize: 13, marginTop: 5 }}>{label}</div>
            </div>
        </div>
    );
}
