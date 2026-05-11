"use client";
import { useState } from "react";
import AdminModal from "@/components/admin/AdminModal";
import { FormGroup, Input, Textarea, ImageInput, FormRow, SubmitBtn } from "@/components/admin/FormFields";
import { testimonials as initial } from "@/data/site";

const empty = { name: "", designation: "", quote: "", img: "", project: "" };

export default function AdminTestimonials() {
    const [items, setItems]     = useState(initial.map((t, i) => ({ ...t, id: i + 1 })));
    const [modal, setModal]     = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm]       = useState(empty);
    const [search, setSearch]   = useState("");
    const [loading, setLoading] = useState(false);

    const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
    const openAdd  = () => { setEditing(null); setForm(empty); setModal(true); };
    const openEdit = (item) => { setEditing(item.id); setForm({ name: item.name, designation: item.designation, quote: item.quote, img: item.img, project: item.project }); setModal(true); };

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
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search testimonials..."
                        style={{ background: "#fafafa", border: "1px solid #e5e7eb", color: "#111", fontSize: 13, padding: "9px 14px 9px 34px", width: 240, outline: "none" }}
                        onFocus={e => e.target.style.borderColor = "#c8a96e"}
                        onBlur={e => e.target.style.borderColor = "#e5e7eb"}
                    />
                </div>
                <button onClick={openAdd} style={{ background: "#c8a96e", color: "#fff", border: "none", padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                    <i className="fa-solid fa-plus" /> Add Testimonial
                </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
                {filtered.map(t => (
                    <div key={t.id} style={{ background: "#fff", border: "1px solid #e5e7eb", padding: "18px", transition: "box-shadow .2s" }}
                        onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.07)"}
                        onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
                    >
                        <div style={{ display: "flex", gap: 3, marginBottom: 10 }}>
                            {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star" style={{ color: "#c8a96e", fontSize: 11 }} />)}
                        </div>
                        <p style={{ color: "#555", fontSize: 13, lineHeight: 1.7, marginBottom: 12, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                            &ldquo;{t.quote}&rdquo;
                        </p>
                        {t.project && (
                            <span style={{ background: "rgba(200,169,110,0.08)", border: "1px solid rgba(200,169,110,0.25)", color: "#a07840", fontSize: 10, padding: "3px 9px", letterSpacing: 1, textTransform: "uppercase", display: "inline-block", marginBottom: 12 }}>
                                {t.project}
                            </span>
                        )}
                        <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 12, borderTop: "1px solid #f0f0f0" }}>
                            <img src={t.img} alt={t.name} style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover", border: "2px solid #c8a96e" }} />
                            <div style={{ flex: 1 }}>
                                <div style={{ color: "#111", fontWeight: 700, fontSize: 13 }}>{t.name}</div>
                                <div style={{ color: "#c8a96e", fontSize: 11, marginTop: 1 }}>{t.designation}</div>
                            </div>
                            <div style={{ display: "flex", gap: 6 }}>
                                <button onClick={() => openEdit(t)} style={{ background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.3)", color: "#c8a96e", width: 30, height: 30, cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <i className="fa-solid fa-pen" />
                                </button>
                                <button onClick={() => remove(t.id)} style={{ background: "#fff0f0", border: "1px solid #fca5a5", color: "#ef4444", width: 30, height: 30, cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <i className="fa-solid fa-trash" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {filtered.length === 0 && (
                    <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 60, color: "#bbb" }}>No testimonials found.</div>
                )}
            </div>

            <AdminModal open={modal} onClose={() => setModal(false)} title={editing ? "Edit Testimonial" : "Add Testimonial"}>
                <form onSubmit={save}>
                    <FormRow>
                        <FormGroup label="Client Name" required>
                            <Input value={form.name} onChange={f("name")} placeholder="e.g. Mark Donnel" required />
                        </FormGroup>
                        <FormGroup label="Designation" required>
                            <Input value={form.designation} onChange={f("designation")} placeholder="e.g. Homeowner, Dubai" required />
                        </FormGroup>
                    </FormRow>
                    <FormGroup label="Project Name">
                        <Input value={form.project} onChange={f("project")} placeholder="e.g. Luxury Apartment Fit-Out" />
                    </FormGroup>
                    <FormGroup label="Testimonial Quote" required>
                        <Textarea value={form.quote} onChange={f("quote")} placeholder="Client's testimonial..." rows={4} />
                    </FormGroup>
                    <FormGroup label="Client Photo URL">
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
