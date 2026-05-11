"use client";
import { useState } from "react";
import AdminModal from "@/components/admin/AdminModal";
import { FormGroup, Input, Textarea, ImageInput, Select, FormRow, SubmitBtn } from "@/components/admin/FormFields";
import { services as initial } from "@/data/site";

const ICONS = [
    { value: "fa-building",          label: "Building"          },
    { value: "fa-paint-roller",      label: "Paint Roller"      },
    { value: "fa-couch",             label: "Couch"             },
    { value: "fa-house",             label: "House"             },
    { value: "fa-swatchbook",        label: "Swatchbook"        },
    { value: "fa-drafting-compass",  label: "Drafting Compass"  },
];

const empty = { icon: "fa-building", title: "", brief: "", img: "" };

const searchInput = {
    background: "#fafafa", border: "1px solid #e5e7eb", color: "#111",
    fontSize: 13, padding: "9px 14px 9px 34px", width: 240, outline: "none",
};

export default function AdminServices() {
    const [items, setItems]     = useState(initial.map((s, i) => ({ ...s, id: i + 1 })));
    const [modal, setModal]     = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm]       = useState(empty);
    const [search, setSearch]   = useState("");
    const [loading, setLoading] = useState(false);

    const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
    const openAdd  = () => { setEditing(null); setForm(empty); setModal(true); };
    const openEdit = (item) => { setEditing(item.id); setForm({ icon: item.icon, title: item.title, brief: item.brief, img: item.img }); setModal(true); };

    const save = async (e) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 500));
        if (editing) setItems(p => p.map(s => s.id === editing ? { ...s, ...form } : s));
        else setItems(p => [...p, { ...form, id: Date.now() }]);
        setLoading(false); setModal(false);
    };

    const remove = (id) => setItems(p => p.filter(s => s.id !== id));
    const filtered = items.filter(s => s.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <div style={{ position: "relative" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "#ccc", fontSize: 12 }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search services..."
                        style={searchInput}
                        onFocus={e => e.target.style.borderColor = "#c8a96e"}
                        onBlur={e => e.target.style.borderColor = "#e5e7eb"}
                    />
                </div>
                <button onClick={openAdd} style={{ background: "#c8a96e", color: "#fff", border: "none", padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                    <i className="fa-solid fa-plus" /> Add Service
                </button>
            </div>

            <div style={{ background: "#fff", border: "1px solid #e5e7eb", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                            {["#", "Icon", "Title", "Description", "Image", "Actions"].map(h => (
                                <th key={h} style={{ padding: "13px 18px", textAlign: "left", color: "#aaa", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((s, i) => (
                            <tr key={s.id} style={{ borderBottom: "1px solid #f9f9f9", transition: "background .15s" }}
                                onMouseEnter={e => e.currentTarget.style.background = "#fafafa"}
                                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                            >
                                <td style={{ padding: "13px 18px", color: "#bbb", fontSize: 13 }}>{i + 1}</td>
                                <td style={{ padding: "13px 18px" }}>
                                    <div style={{ width: 34, height: 34, background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <i className={`fa-solid ${s.icon}`} style={{ color: "#c8a96e", fontSize: 13 }} />
                                    </div>
                                </td>
                                <td style={{ padding: "13px 18px", color: "#111", fontSize: 14, fontWeight: 600 }}>{s.title}</td>
                                <td style={{ padding: "13px 18px", color: "#888", fontSize: 13, maxWidth: 260 }}>
                                    <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{s.brief}</span>
                                </td>
                                <td style={{ padding: "13px 18px" }}>
                                    {s.img && <img src={s.img} alt="" style={{ width: 60, height: 38, objectFit: "cover", border: "1px solid #e5e7eb" }} />}
                                </td>
                                <td style={{ padding: "13px 18px" }}>
                                    <div style={{ display: "flex", gap: 7 }}>
                                        <button onClick={() => openEdit(s)} style={{ background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.3)", color: "#c8a96e", width: 32, height: 32, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <i className="fa-solid fa-pen" />
                                        </button>
                                        <button onClick={() => remove(s.id)} style={{ background: "#fff0f0", border: "1px solid #fca5a5", color: "#ef4444", width: 32, height: 32, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <i className="fa-solid fa-trash" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && (
                            <tr><td colSpan={6} style={{ padding: 40, textAlign: "center", color: "#bbb", fontSize: 14 }}>No services found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AdminModal open={modal} onClose={() => setModal(false)} title={editing ? "Edit Service" : "Add New Service"}>
                <form onSubmit={save}>
                    <FormRow>
                        <FormGroup label="Service Title" required>
                            <Input value={form.title} onChange={f("title")} placeholder="e.g. Interior Design" required />
                        </FormGroup>
                        <FormGroup label="Icon">
                            <Select value={form.icon} onChange={f("icon")} options={ICONS} />
                        </FormGroup>
                    </FormRow>
                    <FormGroup label="Description" required>
                        <Textarea value={form.brief} onChange={f("brief")} placeholder="Brief description..." rows={3} />
                    </FormGroup>
                    <FormGroup label="Image URL">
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
