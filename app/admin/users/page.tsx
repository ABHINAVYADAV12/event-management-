"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type User = {
    id: string;
    name: string | null;
    email: string;
    role: string;
    createdAt: string;
};

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/users");
            if (!res.ok) throw new Error("Failed to fetch users");
            const data = await res.json();
            setUsers(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this user?")) return;
        setDeletingId(id);
        try {
            const res = await fetch(`/api/admin/users?id=${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete user");
            setUsers(users.filter(u => u.id !== id));
        } catch (err: any) {
            alert(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    const roleColor: Record<string, string> = {
        ADMIN: "#4169E1",
        VENDOR: "#388e3c",
        USER: "#6a6a6a",
    };

    return (
        <main style={{ minHeight: "100vh", background: "#c0c0c0", padding: "2rem", fontFamily: "sans-serif" }}>
            {/* Header */}
            <div style={{
                background: "#4169E1",
                padding: "1rem 2rem",
                borderRadius: "4px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "2rem",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
            }}>
                <span style={{ color: "white", fontWeight: "700", fontSize: "1.3rem" }}>User Management</span>
                <div style={{ display: "flex", gap: "1rem" }}>
                    <Link href="/admin/maintenance" style={{
                        background: "white", color: "black", padding: "0.5rem 1.5rem",
                        borderRadius: "8px", textDecoration: "none", fontWeight: "600", fontSize: "0.9rem"
                    }}>
                        ← Back
                    </Link>
                    <button onClick={() => window.location.href = "/"} style={{
                        background: "white", color: "black", padding: "0.5rem 1.5rem",
                        borderRadius: "8px", fontWeight: "600", fontSize: "0.9rem", border: "1px solid #ccc"
                    }}>
                        Log Out
                    </button>
                </div>
            </div>

            {loading && (
                <div style={{ textAlign: "center", color: "#333", fontSize: "1.2rem", padding: "3rem" }}>
                    Loading users...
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
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 2fr 1fr 1fr auto",
                        gap: "1px",
                        background: "#4169E1"
                    }}>
                        {["Name", "Email", "Role", "Joined", "Action"].map(h => (
                            <div key={h} style={{
                                background: "#4169E1", color: "white", padding: "1rem",
                                fontWeight: "700", textAlign: "center"
                            }}>
                                {h}
                            </div>
                        ))}
                    </div>

                    {/* Table Rows */}
                    {users.length === 0 ? (
                        <div style={{ padding: "2rem", textAlign: "center", color: "#555" }}>No users found.</div>
                    ) : (
                        users.map((user, i) => (
                            <div key={user.id} style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 2fr 1fr 1fr auto",
                                gap: "1px",
                                background: i % 2 === 0 ? "#c8c8c8" : "#d8d8d8",
                            }}>
                                <div style={{ padding: "0.9rem 1rem", color: "#333", textAlign: "center" }}>{user.name || "—"}</div>
                                <div style={{ padding: "0.9rem 1rem", color: "#333", textAlign: "center", wordBreak: "break-all" }}>{user.email}</div>
                                <div style={{ padding: "0.9rem 1rem", textAlign: "center" }}>
                                    <span style={{
                                        background: roleColor[user.role] || "#888",
                                        color: "white",
                                        padding: "0.25rem 0.75rem",
                                        borderRadius: "20px",
                                        fontSize: "0.85rem",
                                        fontWeight: "600"
                                    }}>
                                        {user.role}
                                    </span>
                                </div>
                                <div style={{ padding: "0.9rem 1rem", color: "#555", textAlign: "center", fontSize: "0.9rem" }}>
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </div>
                                <div style={{ padding: "0.9rem 1rem", textAlign: "center" }}>
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        disabled={deletingId === user.id}
                                        style={{
                                            background: "#cc2222",
                                            color: "white",
                                            border: "none",
                                            padding: "0.4rem 1rem",
                                            borderRadius: "6px",
                                            cursor: "pointer",
                                            fontWeight: "600",
                                            opacity: deletingId === user.id ? 0.5 : 1
                                        }}
                                    >
                                        {deletingId === user.id ? "Deleting..." : "Delete"}
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            <div style={{ marginTop: "1rem", color: "#555", fontSize: "0.9rem", textAlign: "right" }}>
                Total users: {users.length}
            </div>
        </main>
    );
}
