"use client";
import { useState } from "react";
import AdminModal from "@/components/admin/AdminModal";
import { FormGroup, Input, Textarea, ImageInput, FormRow, SubmitBtn } from "@/components/admin/FormFields";
import { teams as initial } from "@/data/site";

const empty = { name: "", designation: "", bio: "", img: "" };

export default function AdminTeam() {
    const [items, setItems]     = useState(initial.map((t, i) => ({ ...t, id: i + 1 })));
    const [modal, setModal]     = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm]       = useState(empty);
    const [search, setSearch]   = useState("");
    const [loading, setLoading] = useState(false);

    const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
    const openAdd  = () => { setEditing(null); setForm(empty); setModal(true); };
    const openEdit = (item) => { setEditing(item.id); setForm({ name: item.name, designation: item.designation, bio: item.bio, img: item.img }); setModal(true); };

    const save = async (e) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 500));
        if (editing) setItems(p => p.map(t => t.id === editing ? { ...t, ...form } : t));
        else setItems(p => [...p, { ...form, id: Date.now() }]);
        setLoading(false); setModal(false);
    };

    const remove = (id) => setItems(p => p.filter(t => t.id !== id));
    const filtered = items.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.designation.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <div style={{ position: "relative" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "#ccc", fontSize: 12 }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search team..."
                        style={{ background: "#fafafa", border: "1px solid #e5e7eb", color: "#111", fontSize: 13, padding: "9px 14px 9px 34px", width: 240, outline: "none" }}
                        onFocus={e => e.target.style.borderColor = "#c8a96e"}
                        onBlur={e => e.target.style.borderColor = "#e5e7eb"}
                    />
                </div>
                <button onClick={openAdd} style={{ background: "#c8a96e", color: "#fff", border: "none", padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                    <i className="fa-solid fa-user-plus" /> Add Member
                </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16 }}>
                {filtered.map(t => (
                    <div key={t.id} style={{ background: "#fff", border: "1px solid #e5e7eb", overflow: "hidden", transition: "box-shadow .2s" }}
                        onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)"}
                        onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
                    >
                        <div style={{ height: 170, overflow: "hidden" }}>
                            <img src={t.img || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80"} alt={t.name}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                        <div style={{ padding: "14px 16px" }}>
                            <div style={{ color: "#111", fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{t.name}</div>
                            <div style={{ color: "#c8a96e", fontSize: 12, marginBottom: 8, fontWeight: 600 }}>{t.designation}</div>
                            <p style={{ color: "#888", fontSize: 12, lineHeight: 1.6, margin: "0 0 12px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{t.bio}</p>
                            <div style={{ display: "flex", gap: 7 }}>
                                <button onClick={() => openEdit(t)} style={{ flex: 1, background: "rgba(200,169,110,0.08)", border: "1px solid rgba(200,169,110,0.3)", color: "#c8a96e", padding: "7px", cursor: "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                                    <i className="fa-solid fa-pen" /> Edit
                                </button>
                                <button onClick={() => remove(t.id)} style={{ background: "#fff0f0", border: "1px solid #fca5a5", color: "#ef4444", padding: "7px 11px", cursor: "pointer", fontSize: 12 }}>
                                    <i className="fa-solid fa-trash" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {filtered.length === 0 && (
                    <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 60, color: "#bbb" }}>No team members found.</div>
                )}
            </div>

            <AdminModal open={modal} onClose={() => setModal(false)} title={editing ? "Edit Team Member" : "Add Team Member"}>
                <form onSubmit={save}>
                    <FormRow>
                        <FormGroup label="Full Name" required>
                            <Input value={form.name} onChange={f("name")} placeholder="e.g. Sarah Mitchell" required />
                        </FormGroup>
                        <FormGroup label="Designation" required>
                            <Input value={form.designation} onChange={f("designation")} placeholder="e.g. CEO & Founder" required />
                        </FormGroup>
                    </FormRow>
                    <FormGroup label="Bio">
                        <Textarea value={form.bio} onChange={f("bio")} placeholder="Short bio..." rows={3} />
                    </FormGroup>
                    <FormGroup label="Photo URL">
                        <ImageInput value={form.img} onChange={f("img")} />
                    </FormGroup>
                    <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 6 }}>
                        <button type="button" onClick={() => setModal(false)} style={{ background: "#f5f5f5", border: "1px solid #e5e7eb", color: "#555", padding: "11px 18px", cursor: "pointer", fontSize: 13 }}>Cancel</button>
                        <SubmitBtn loading={loading} />
                    </div>
                </form>
            </AdminModal>
        </div>
    );
}
