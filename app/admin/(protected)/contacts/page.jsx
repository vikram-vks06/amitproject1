"use client";
import { useState } from "react";
import AdminModal from "@/components/admin/AdminModal";
import { FormGroup, Textarea, SubmitBtn } from "@/components/admin/FormFields";

const DEMO = [
    { id: 1, name: "James Harrington", email: "james@nexusgroup.com",  phone: "+1 234 567 890",  subject: "Office Building Enquiry",      message: "We are looking for a complete office building construction for our new HQ. Please send us a quote.", status: "New",       date: "2024-12-01" },
    { id: 2, name: "Layla Nasser",      email: "layla@email.com",       phone: "+971 50 123 456", subject: "Villa Renovation",             message: "I would like to renovate my 4-bedroom villa. Can we schedule a consultation?",                        status: "Replied",   date: "2024-11-28" },
    { id: 3, name: "Carlos Mendez",     email: "carlos@propdev.com",    phone: "+44 7700 900123", subject: "Interior Design Package",      message: "Looking for a full interior design package for a new residential development of 12 units.",             status: "New",       date: "2024-11-25" },
    { id: 4, name: "Mia Davis",         email: "mia@interiors.com",     phone: "+1 555 987 654",  subject: "Decoration & Styling",         message: "Need decoration and styling services for a luxury penthouse apartment.",                                status: "In Review", date: "2024-11-20" },
    { id: 5, name: "Howard Gilmore",    email: "howard@realestate.com", phone: "+1 800 456 789",  subject: "Multi-Storey Building Project", message: "We have a plot and need full construction services for a 10-storey residential building.",               status: "Replied",   date: "2024-11-15" },
    { id: 6, name: "Ryan Chen",         email: "ryan@chen.com",         phone: "+65 9123 4567",   subject: "Architecture Consultation",    message: "Looking for architectural planning and 3D visualisation for a commercial project.",                     status: "New",       date: "2024-11-10" },
];

const badge = (s) => s === "New"
    ? { background: "rgba(200,169,110,0.1)", color: "#a07840" }
    : s === "Replied"
    ? { background: "#dcfce7", color: "#16a34a" }
    : { background: "#dbeafe", color: "#2563eb" };

export default function AdminContacts() {
    const [items, setItems]         = useState(DEMO);
    const [selected, setSelected]   = useState(null);
    const [replyModal, setReplyModal] = useState(false);
    const [reply, setReply]         = useState("");
    const [loading, setLoading]     = useState(false);
    const [search, setSearch]       = useState("");
    const [filter, setFilter]       = useState("All");

    const openReply = (item) => { setSelected(item); setReply(""); setReplyModal(true); };

    const sendReply = async (e) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 600));
        setItems(p => p.map(c => c.id === selected.id ? { ...c, status: "Replied" } : c));
        setLoading(false); setReplyModal(false);
    };

    const remove   = (id) => setItems(p => p.filter(c => c.id !== id));
    const markRead = (id) => setItems(p => p.map(c => c.id === id ? { ...c, status: "In Review" } : c));

    const filtered = items
        .filter(c => filter === "All" || c.status === filter)
        .filter(c =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.email.toLowerCase().includes(search.toLowerCase()) ||
            c.subject.toLowerCase().includes(search.toLowerCase())
        );

    const counts = {
        All: items.length,
        New: items.filter(c => c.status === "New").length,
        "In Review": items.filter(c => c.status === "In Review").length,
        Replied: items.filter(c => c.status === "Replied").length,
    };

    return (
        <div>
            {/* summary tabs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 12, marginBottom: 20 }}>
                {Object.entries(counts).map(([k, v]) => (
                    <div key={k} onClick={() => setFilter(k)} style={{
                        background: filter === k ? "rgba(200,169,110,0.08)" : "#fff",
                        border: `1px solid ${filter === k ? "#c8a96e" : "#e5e7eb"}`,
                        padding: "14px 18px", cursor: "pointer", transition: "all .15s",
                    }}>
                        <div style={{ color: filter === k ? "#c8a96e" : "#111", fontSize: 22, fontWeight: 800 }}>{v}</div>
                        <div style={{ color: "#888", fontSize: 12, marginTop: 3 }}>{k}</div>
                    </div>
                ))}
            </div>

            {/* search */}
            <div style={{ position: "relative", marginBottom: 16, maxWidth: 400 }}>
                <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "#ccc", fontSize: 12 }} />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email or subject..."
                    style={{ background: "#fafafa", border: "1px solid #e5e7eb", color: "#111", fontSize: 13, padding: "9px 14px 9px 34px", width: "100%", outline: "none" }}
                    onFocus={e => e.target.style.borderColor = "#c8a96e"}
                    onBlur={e => e.target.style.borderColor = "#e5e7eb"}
                />
            </div>

            {/* table */}
            <div style={{ background: "#fff", border: "1px solid #e5e7eb", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                            {["Name", "Email", "Subject", "Date", "Status", "Actions"].map(h => (
                                <th key={h} style={{ padding: "13px 18px", textAlign: "left", color: "#aaa", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(c => (
                            <tr key={c.id} style={{ borderBottom: "1px solid #f9f9f9", transition: "background .15s" }}
                                onMouseEnter={e => e.currentTarget.style.background = "#fafafa"}
                                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                            >
                                <td style={{ padding: "13px 18px" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                                        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg,#c8a96e,#8a6a3a)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                                            {c.name[0]}
                                        </div>
                                        <span style={{ color: "#111", fontSize: 13, fontWeight: 600 }}>{c.name}</span>
                                    </div>
                                </td>
                                <td style={{ padding: "13px 18px", color: "#888", fontSize: 13 }}>{c.email}</td>
                                <td style={{ padding: "13px 18px", color: "#555", fontSize: 13, maxWidth: 200 }}>
                                    <span style={{ display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{c.subject}</span>
                                </td>
                                <td style={{ padding: "13px 18px", color: "#bbb", fontSize: 12, whiteSpace: "nowrap" }}>{c.date}</td>
                                <td style={{ padding: "13px 18px" }}>
                                    <span style={{ ...badge(c.status), fontSize: 11, padding: "3px 9px", fontWeight: 600 }}>{c.status}</span>
                                </td>
                                <td style={{ padding: "13px 18px" }}>
                                    <div style={{ display: "flex", gap: 6 }}>
                                        <button onClick={() => openReply(c)} title="Reply" style={{ background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.3)", color: "#c8a96e", width: 30, height: 30, cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <i className="fa-solid fa-reply" />
                                        </button>
                                        <button onClick={() => markRead(c.id)} title="Mark In Review" style={{ background: "#dbeafe", border: "1px solid #93c5fd", color: "#2563eb", width: 30, height: 30, cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <i className="fa-solid fa-eye" />
                                        </button>
                                        <button onClick={() => remove(c.id)} title="Delete" style={{ background: "#fff0f0", border: "1px solid #fca5a5", color: "#ef4444", width: 30, height: 30, cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <i className="fa-solid fa-trash" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && (
                            <tr><td colSpan={6} style={{ padding: 40, textAlign: "center", color: "#bbb", fontSize: 14 }}>No contacts found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Reply modal */}
            <AdminModal open={replyModal} onClose={() => setReplyModal(false)} title="Reply to Enquiry" width={500}>
                {selected && (
                    <form onSubmit={sendReply}>
                        <div style={{ background: "#fafafa", border: "1px solid #e5e7eb", padding: "14px", marginBottom: 18 }}>
                            <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#c8a96e,#8a6a3a)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, flexShrink: 0 }}>
                                    {selected.name[0]}
                                </div>
                                <div>
                                    <div style={{ color: "#111", fontWeight: 700, fontSize: 13 }}>{selected.name}</div>
                                    <div style={{ color: "#c8a96e", fontSize: 12 }}>{selected.email}</div>
                                </div>
                            </div>
                            <div style={{ color: "#888", fontSize: 12, marginBottom: 5 }}>
                                <strong style={{ color: "#555" }}>Subject:</strong> {selected.subject}
                            </div>
                            <p style={{ color: "#888", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{selected.message}</p>
                        </div>
                        <FormGroup label="Your Reply" required>
                            <Textarea value={reply} onChange={e => setReply(e.target.value)} placeholder={`Hi ${selected.name},\n\nThank you for your enquiry...`} rows={5} />
                        </FormGroup>
                        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                            <button type="button" onClick={() => setReplyModal(false)} style={{ background: "#f5f5f5", border: "1px solid #e5e7eb", color: "#555", padding: "11px 18px", cursor: "pointer", fontSize: 13 }}>Cancel</button>
                            <SubmitBtn label="Send Reply" loading={loading} />
                        </div>
                    </form>
                )}
            </AdminModal>
        </div>
    );
}
