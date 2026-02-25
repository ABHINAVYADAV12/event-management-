"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Vendor = { id: string; name: string | null; email: string; };

const DURATIONS = [
    { label: "6 Months", value: "SIX_MONTHS" },
    { label: "1 Year", value: "ONE_YEAR" },
    { label: "2 Years", value: "TWO_YEARS" },
];

export default function AddVendorMembershipPage() {
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [vendorId, setVendorId] = useState("");
    const [duration, setDuration] = useState("SIX_MONTHS");
    const [loading, setLoading] = useState(false);
    const [fetchingVendors, setFetchingVendors] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("/api/admin/users")
            .then(r => r.json())
            .then(data => {
                const vendorList = data.filter((u: any) => u.role === "VENDOR");
                setVendors(vendorList);
                if (vendorList.length > 0) setVendorId(vendorList[0].id);
            })
            .finally(() => setFetchingVendors(false));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(""); setError("");
        try {
            const res = await fetch("/api/admin/vendor-membership", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ vendorId, duration }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to create membership");
            setMessage(`✓ Membership created! Number: ${data.membership.membershipNumber}`);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        background: "#d3d3d3",
        border: "1px solid #a0a0a0",
        borderRadius: "8px",
        padding: "0.9rem 1rem",
        color: "#000",
        fontSize: "1rem",
        width: "100%",
    };

    const labelStyle = {
        background: "#4169E1",
        color: "white",
        padding: "0.9rem 1.5rem",
        borderRadius: "8px",
        fontWeight: "700",
        minWidth: "160px",
        textAlign: "center" as const,
    };

    return (
        <main style={{ minHeight: "100vh", background: "#c0c0c0", padding: "2rem", fontFamily: "sans-serif" }}>
            {/* Header */}
            <div style={{
                background: "#4169E1", padding: "1rem 2rem", borderRadius: "4px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginBottom: "2rem", boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
            }}>
                <span style={{ color: "white", fontWeight: "700", fontSize: "1.3rem" }}>Add Vendor Membership</span>
                <Link href="/admin/maintenance" style={{
                    background: "white", color: "black", padding: "0.5rem 1.5rem",
                    borderRadius: "8px", textDecoration: "none", fontWeight: "600"
                }}>← Back</Link>
            </div>

            <div style={{ maxWidth: "650px", margin: "0 auto" }}>
                <div style={{ background: "#4169E1", padding: "2.5rem", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
                    {message && (
                        <div style={{ background: "rgba(0,200,0,0.15)", border: "1px solid #0a0", color: "#0a0", padding: "0.75rem 1rem", borderRadius: "8px", marginBottom: "1.5rem", fontWeight: "600" }}>
                            {message}
                        </div>
                    )}
                    {error && (
                        <div style={{ background: "rgba(255,0,0,0.15)", border: "1px solid #c00", color: "#c00", padding: "0.75rem 1rem", borderRadius: "8px", marginBottom: "1.5rem", fontWeight: "600" }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        {/* Vendor Select */}
                        <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: "1rem", alignItems: "center" }}>
                            <div style={labelStyle}>Vendor</div>
                            {fetchingVendors ? (
                                <div style={{ ...inputStyle, color: "#888" }}>Loading vendors...</div>
                            ) : vendors.length === 0 ? (
                                <div style={{ ...inputStyle, color: "#c00" }}>No vendors found. Please register a vendor first.</div>
                            ) : (
                                <select value={vendorId} onChange={e => setVendorId(e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
                                    {vendors.map(v => (
                                        <option key={v.id} value={v.id}>{v.name || v.email} ({v.email})</option>
                                    ))}
                                </select>
                            )}
                        </div>

                        {/* Duration Select */}
                        <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: "1rem", alignItems: "center" }}>
                            <div style={labelStyle}>Duration</div>
                            <select value={duration} onChange={e => setDuration(e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
                                {DURATIONS.map(d => (
                                    <option key={d.value} value={d.value}>{d.label}</option>
                                ))}
                            </select>
                        </div>

                        {/* Submit */}
                        <div style={{ textAlign: "center", marginTop: "1rem" }}>
                            <button type="submit" disabled={loading || vendors.length === 0} style={{
                                background: "white", color: "#4169E1", border: "none",
                                padding: "0.9rem 3rem", borderRadius: "8px", fontWeight: "700",
                                fontSize: "1rem", cursor: "pointer",
                                opacity: (loading || vendors.length === 0) ? 0.6 : 1
                            }}>
                                {loading ? "Creating..." : "Add Membership"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
