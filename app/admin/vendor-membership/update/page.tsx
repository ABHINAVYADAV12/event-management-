"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Membership = {
    id: string;
    membershipNumber: string;
    duration: string;
    status: string;
    startDate: string;
    endDate: string;
    user: { id: string; name: string | null; email: string };
};

const DURATION_LABELS: Record<string, string> = {
    SIX_MONTHS: "6 Months",
    ONE_YEAR: "1 Year",
    TWO_YEARS: "2 Years",
};

export default function UpdateVendorMembershipPage() {
    const [memberships, setMemberships] = useState<Membership[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [error, setError] = useState("");

    const fetchMemberships = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/vendor-membership");
            if (!res.ok) throw new Error("Failed to fetch memberships");
            setMemberships(await res.json());
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchMemberships(); }, []);

    const updateStatus = async (membershipId: string, status: string) => {
        setUpdatingId(membershipId);
        try {
            const res = await fetch("/api/admin/vendor-membership", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ membershipId, status }),
            });
            if (!res.ok) throw new Error("Update failed");
            setMemberships(memberships.map(m =>
                m.id === membershipId ? { ...m, status } : m
            ));
        } catch (err: any) {
            alert(err.message);
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <main style={{ minHeight: "100vh", background: "#c0c0c0", padding: "2rem", fontFamily: "sans-serif" }}>
            {/* Header */}
            <div style={{
                background: "#4169E1", padding: "1rem 2rem", borderRadius: "4px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginBottom: "2rem", boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
            }}>
                <span style={{ color: "white", fontWeight: "700", fontSize: "1.3rem" }}>Vendor Memberships</span>
                <div style={{ display: "flex", gap: "1rem" }}>
                    <Link href="/admin/vendor-membership/add" style={{
                        background: "white", color: "#4169E1", padding: "0.5rem 1.5rem",
                        borderRadius: "8px", textDecoration: "none", fontWeight: "700"
                    }}>+ Add New</Link>
                    <Link href="/admin/maintenance" style={{
                        background: "white", color: "black", padding: "0.5rem 1.5rem",
                        borderRadius: "8px", textDecoration: "none", fontWeight: "600"
                    }}>← Back</Link>
                </div>
            </div>

            {loading && (
                <div style={{ textAlign: "center", color: "#333", fontSize: "1.2rem", padding: "3rem" }}>
                    Loading memberships...
                </div>
            )}
            {error && (
                <div style={{ background: "#ff4d4d22", color: "#b00", padding: "1rem", borderRadius: "8px", marginBottom: "1rem" }}>
                    {error}
                </div>
            )}

            {!loading && !error && (
                <div style={{ background: "#d3d3d3", borderRadius: "4px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                    {/* Table Header */}
                    <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr auto", gap: "1px", background: "#4169E1" }}>
                        {["Vendor", "Membership #", "Duration", "Status", "Expires", "Actions"].map(h => (
                            <div key={h} style={{
                                background: "#4169E1", color: "white", padding: "1rem",
                                fontWeight: "700", textAlign: "center"
                            }}>{h}</div>
                        ))}
                    </div>

                    {memberships.length === 0 ? (
                        <div style={{ padding: "2rem", textAlign: "center", color: "#555" }}>
                            No memberships found.{" "}
                            <Link href="/admin/vendor-membership/add" style={{ color: "#4169E1", fontWeight: "600" }}>
                                Add one →
                            </Link>
                        </div>
                    ) : (
                        memberships.map((m, i) => (
                            <div key={m.id} style={{
                                display: "grid",
                                gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr auto",
                                gap: "1px",
                                background: i % 2 === 0 ? "#c8c8c8" : "#d8d8d8",
                            }}>
                                <div style={{ padding: "0.9rem 1rem", color: "#333" }}>
                                    <div style={{ fontWeight: "600" }}>{m.user.name || "—"}</div>
                                    <div style={{ fontSize: "0.82rem", color: "#555" }}>{m.user.email}</div>
                                </div>
                                <div style={{ padding: "0.9rem 1rem", color: "#333", textAlign: "center", fontFamily: "monospace", fontSize: "0.9rem" }}>
                                    {m.membershipNumber}
                                </div>
                                <div style={{ padding: "0.9rem 1rem", color: "#333", textAlign: "center" }}>
                                    {DURATION_LABELS[m.duration] || m.duration}
                                </div>
                                <div style={{ padding: "0.9rem 1rem", textAlign: "center" }}>
                                    <span style={{
                                        background: m.status === "ACTIVE" ? "#388e3c" : "#cc2222",
                                        color: "white", padding: "0.25rem 0.75rem",
                                        borderRadius: "20px", fontSize: "0.85rem", fontWeight: "600"
                                    }}>
                                        {m.status}
                                    </span>
                                </div>
                                <div style={{ padding: "0.9rem 1rem", color: "#555", textAlign: "center", fontSize: "0.9rem" }}>
                                    {new Date(m.endDate).toLocaleDateString()}
                                </div>
                                <div style={{ padding: "0.9rem 1rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
                                    {m.status !== "ACTIVE" && (
                                        <button
                                            onClick={() => updateStatus(m.id, "ACTIVE")}
                                            disabled={updatingId === m.id}
                                            style={{
                                                background: "#388e3c", color: "white", border: "none",
                                                padding: "0.4rem 0.8rem", borderRadius: "6px", cursor: "pointer",
                                                fontWeight: "600", fontSize: "0.85rem",
                                                opacity: updatingId === m.id ? 0.5 : 1
                                            }}
                                        >Activate</button>
                                    )}
                                    {m.status !== "CANCELLED" && (
                                        <button
                                            onClick={() => updateStatus(m.id, "CANCELLED")}
                                            disabled={updatingId === m.id}
                                            style={{
                                                background: "#cc2222", color: "white", border: "none",
                                                padding: "0.4rem 0.8rem", borderRadius: "6px", cursor: "pointer",
                                                fontWeight: "600", fontSize: "0.85rem",
                                                opacity: updatingId === m.id ? 0.5 : 1
                                            }}
                                        >Cancel</button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            <div style={{ marginTop: "1rem", color: "#555", fontSize: "0.9rem", textAlign: "right" }}>
                Total memberships: {memberships.length}
            </div>
        </main>
    );
}
