"use client";
import { useState } from "react";
import AdminModal from "@/components/admin/AdminModal";
import { FormGroup, Input, ImageInput, Select, FormRow, SubmitBtn } from "@/components/admin/FormFields";
import { projects as initial } from "@/data/site";

const CATS   = [{ value: "Building", label: "Building" }, { value: "Residence", label: "Residence" }, { value: "Interior", label: "Interior" }];
const STATUS = [{ value: "Completed", label: "Completed" }, { value: "In Progress", label: "In Progress" }, { value: "On Hold", label: "On Hold" }];
const empty  = { title: "", filter: "Building", year: "", img: "", status: "Completed" };

const sc  = (s) => s === "Completed" ? "#16a34a" : s === "In Progress" ? "#c8a96e" : "#ef4444";
const sbg = (s) => s === "Completed" ? "#dcfce7" : s === "In Progress" ? "rgba(200,169,110,0.12)" : "#fee2e2";

export default function AdminProjects() {
    const [items, setItems]     = useState(initial.map((p, i) => ({ ...p, id: i + 1, status: "Completed" })));
    const [modal, setModal]     = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm]       = useState(empty);
    const [search, setSearch]   = useState("");
    const [loading, setLoading] = useState(false);

    const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
    const openAdd  = () => { setEditing(null); setForm(empty); setModal(true); };
    const openEdit = (item) => { setEditing(item.id); setForm({ title: item.title, filter: item.filter, year: item.year, img: item.img, status: item.status }); setModal(true); };

    const save = async (e) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 500));
        if (editing) setItems(p => p.map(x => x.id === editing ? { ...x, ...form } : x));
        else setItems(p => [...p, { ...form, id: Date.now() }]);
        setLoading(false); setModal(false);
    };

    const remove = (id) => setItems(p => p.filter(x => x.id !== id));
    const filtered = items.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                <div style={{ position: "relative" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "#ccc", fontSize: 12 }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..."
                        style={{ background: "#fafafa", border: "1px solid #e5e7eb", color: "#111", fontSize: 13, padding: "9px 14px 9px 34px", width: 240, outline: "none" }}
                        onFocus={e => e.target.style.borderColor = "#c8a96e"}
                        onBlur={e => e.target.style.borderColor = "#e5e7eb"}
                    />
                </div>
                <button onClick={openAdd} style={{ background: "#c8a96e", color: "#fff", border: "none", padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                    <i className="fa-solid fa-folder-plus" /> Add Project
                </button>
            </div>

            <div style={{ background: "#fff", border: "1px solid #e5e7eb", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                            {["Image", "Title", "Category", "Year", "Status", "Actions"].map(h => (
                                <th key={h} style={{ padding: "13px 18px", textAlign: "left", color: "#aaa", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(p => (
                            <tr key={p.id} style={{ borderBottom: "1px solid #f9f9f9", transition: "background .15s" }}
                                onMouseEnter={e => e.currentTarget.style.background = "#fafafa"}
                                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                            >
                                <td style={{ padding: "11px 18px" }}>
                                    <img src={p.img} alt={p.title} style={{ width: 70, height: 46, objectFit: "cover", border: "1px solid #e5e7eb" }} />
                                </td>
                                <td style={{ padding: "11px 18px", color: "#111", fontSize: 13, fontWeight: 600 }}>{p.title}</td>
                                <td style={{ padding: "11px 18px" }}>
                                    <span style={{ background: "rgba(200,169,110,0.1)", color: "#c8a96e", fontSize: 11, padding: "3px 9px", fontWeight: 600 }}>{p.filter}</span>
                                </td>
                                <td style={{ padding: "11px 18px", color: "#888", fontSize: 13 }}>{p.year}</td>
                                <td style={{ padding: "11px 18px" }}>
                                    <span style={{ background: sbg(p.status), color: sc(p.status), fontSize: 11, padding: "3px 9px", fontWeight: 600 }}>{p.status}</span>
                                </td>
                                <td style={{ padding: "11px 18px" }}>
                                    <div style={{ display: "flex", gap: 7 }}>
                                        <button onClick={() => openEdit(p)} style={{ background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.3)", color: "#c8a96e", width: 32, height: 32, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <i className="fa-solid fa-pen" />
                                        </button>
                                        <button onClick={() => remove(p.id)} style={{ background: "#fff0f0", border: "1px solid #fca5a5", color: "#ef4444", width: 32, height: 32, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <i className="fa-solid fa-trash" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && (
                            <tr><td colSpan={6} style={{ padding: 40, textAlign: "center", color: "#bbb", fontSize: 14 }}>No projects found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AdminModal open={modal} onClose={() => setModal(false)} title={editing ? "Edit Project" : "Add New Project"}>
                <form onSubmit={save}>
                    <FormGroup label="Project Title" required>
                        <Input value={form.title} onChange={f("title")} placeholder="e.g. Skyline Tower Complex" required />
                    </FormGroup>
                    <FormRow>
                        <FormGroup label="Category">
                            <Select value={form.filter} onChange={f("filter")} options={CATS} />
                        </FormGroup>
                        <FormGroup label="Year">
                            <Input value={form.year} onChange={f("year")} placeholder="e.g. 2024" />
                        </FormGroup>
                    </FormRow>
                    <FormGroup label="Status">
                        <Select value={form.status} onChange={f("status")} options={STATUS} />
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
