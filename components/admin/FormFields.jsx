"use client";

const fieldStyle = {
    width: "100%",
    background: "#fafafa",
    border: "1px solid #e5e7eb",
    color: "#111",
    fontSize: 14,
    padding: "10px 13px",
    outline: "none",
    transition: "border-color .2s",
    fontFamily: "inherit",
};

const labelStyle = {
    display: "block",
    color: "#555",
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: 0.3,
    textTransform: "uppercase",
    marginBottom: 7,
};

export function FormGroup({ label, children, required }) {
    return (
        <div style={{ marginBottom: 18 }}>
            <label style={labelStyle}>{label}{required && <span style={{ color: "#c8a96e", marginLeft: 3 }}>*</span>}</label>
            {children}
        </div>
    );
}

export function Input({ value, onChange, placeholder, type = "text", required }) {
    return (
        <input
            type={type} value={value} onChange={onChange}
            placeholder={placeholder} required={required}
            style={fieldStyle}
            onFocus={e => e.target.style.borderColor = "#c8a96e"}
            onBlur={e => e.target.style.borderColor = "#e5e7eb"}
        />
    );
}

export function Textarea({ value, onChange, placeholder, rows = 4 }) {
    return (
        <textarea
            value={value} onChange={onChange}
            placeholder={placeholder} rows={rows}
            style={{ ...fieldStyle, resize: "vertical" }}
            onFocus={e => e.target.style.borderColor = "#c8a96e"}
            onBlur={e => e.target.style.borderColor = "#e5e7eb"}
        />
    );
}

export function Select({ value, onChange, options }) {
    return (
        <select
            value={value} onChange={onChange}
            style={{ ...fieldStyle, cursor: "pointer" }}
            onFocus={e => e.target.style.borderColor = "#c8a96e"}
            onBlur={e => e.target.style.borderColor = "#e5e7eb"}
        >
            {options.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
            ))}
        </select>
    );
}

export function ImageInput({ value, onChange }) {
    return (
        <div>
            <input
                type="text" value={value} onChange={onChange}
                placeholder="https://images.unsplash.com/..."
                style={fieldStyle}
                onFocus={e => e.target.style.borderColor = "#c8a96e"}
                onBlur={e => e.target.style.borderColor = "#e5e7eb"}
            />
            {value && (
                <div style={{ marginTop: 8, height: 110, overflow: "hidden", border: "1px solid #e5e7eb" }}>
                    <img src={value} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
            )}
        </div>
    );
}

export function FormRow({ children }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {children}
        </div>
    );
}

export function SubmitBtn({ label = "Save Changes", loading }) {
    return (
        <button type="submit" disabled={loading} style={{
            background: "#c8a96e", color: "#fff",
            border: "none", padding: "12px 26px",
            fontWeight: 700, fontSize: 13, letterSpacing: 1,
            textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer",
            display: "inline-flex", alignItems: "center", gap: 8,
            opacity: loading ? 0.7 : 1, transition: "background .2s",
        }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.background = "#b8945a"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#c8a96e"; }}
        >
            {loading ? <i className="fa-solid fa-spinner fa-spin" /> : <i className="fa-solid fa-floppy-disk" />}
            {loading ? "Saving..." : label}
        </button>
    );
}

export function DangerBtn({ label, onClick }) {
    return (
        <button type="button" onClick={onClick} style={{
            background: "#fff", color: "#ef4444",
            border: "1px solid #fca5a5",
            padding: "12px 18px", fontWeight: 600, fontSize: 13,
            cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 7,
            transition: "all .2s",
        }}
            onMouseEnter={e => { e.currentTarget.style.background = "#fee2e2"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
        >
            <i className="fa-solid fa-trash" />{label}
        </button>
    );
}
