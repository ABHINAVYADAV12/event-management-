"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminSignupPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        roleType: "Super Admin"
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const roleTypes = ["Super Admin", "Manager", "System Admin"];

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    role: "ADMIN"
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Signup failed");
            }

            console.log("Admin signed up successfully:", data);
            window.location.href = "/login/admin";
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#c0c0c0", // Light grey background like mockup
            padding: "2rem"
        }}>
            <div style={{ width: "100%", maxWidth: "800px", display: "flex", justifyContent: "space-between", marginBottom: "2rem" }}>
                <button className="btn-primary" style={{ padding: "0.5rem 2rem", background: "rgba(59, 130, 246, 0.8)" }}>Chart</button>
                <button className="btn-primary" onClick={() => window.history.back()} style={{ padding: "0.5rem 2rem", background: "rgba(59, 130, 246, 0.8)" }}>Back</button>
            </div>

            <div style={{
                width: "100%",
                maxWidth: "1000px",
                background: "#d3d3d3", // Slightly different grey for content area
                padding: "3rem",
                borderRadius: "12px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                textAlign: "center"
            }}>
                <div style={{
                    background: "rgba(59, 130, 246, 0.5)", // Light blue header block
                    padding: "1rem",
                    borderRadius: "8px",
                    marginBottom: "4rem",
                    color: "black",
                    fontWeight: "600",
                    fontSize: "1.5rem",
                    border: "1px solid rgba(59, 130, 246, 0.8)"
                }}>
                    Event Management System
                </div>

                {error && <div style={{ color: "#721c24", marginBottom: "1.5rem", background: "#f8d7da", padding: "1rem", borderRadius: "8px", border: "1px solid #f5c6cb" }}>{error}</div>}

                <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "2rem", maxWidth: "800px", margin: "0 auto" }}>

                    {/* Name Field */}
                    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "2rem", alignItems: "center" }}>
                        <div style={{
                            background: "rgba(59, 130, 246, 0.9)", // High contrast blue block
                            color: "white",
                            padding: "1rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            fontSize: "1.1rem",
                            textAlign: "center"
                        }}>
                            Name
                        </div>
                        <input
                            type="text"
                            placeholder="Admin" // Context placeholder
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            style={{
                                background: "rgba(59, 130, 246, 0.8)", // Matching blue block for input
                                border: "none",
                                borderRadius: "8px",
                                padding: "1rem",
                                color: "white",
                                fontSize: "1.1rem",
                                outline: "none"
                            }}
                        />
                    </div>

                    {/* Email Field */}
                    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "2rem", alignItems: "center" }}>
                        <div style={{
                            background: "rgba(59, 130, 246, 0.9)",
                            color: "white",
                            padding: "1rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            fontSize: "1.1rem",
                            textAlign: "center"
                        }}>
                            Email
                        </div>
                        <input
                            type="email"
                            placeholder="Admin" // Context placeholder
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            style={{
                                background: "rgba(59, 130, 246, 0.8)",
                                border: "none",
                                borderRadius: "8px",
                                padding: "1rem",
                                color: "white",
                                fontSize: "1.1rem",
                                outline: "none"
                            }}
                        />
                    </div>

                    {/* Password Field */}
                    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "2rem", alignItems: "center" }}>
                        <div style={{
                            background: "rgba(59, 130, 246, 0.9)",
                            color: "white",
                            padding: "1rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            fontSize: "1.1rem",
                            textAlign: "center"
                        }}>
                            Password
                        </div>
                        <input
                            type="password"
                            placeholder="Admin" // Context placeholder
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            style={{
                                background: "rgba(59, 130, 246, 0.8)",
                                border: "none",
                                borderRadius: "8px",
                                padding: "1rem",
                                color: "white",
                                fontSize: "1.1rem",
                                outline: "none"
                            }}
                        />
                    </div>

                    {/* Admin Role Type Dropdown */}
                    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "2rem", alignItems: "center" }}>
                        <div style={{
                            background: "rgba(59, 130, 246, 0.9)",
                            color: "white",
                            padding: "1rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            fontSize: "1.1rem",
                            textAlign: "center"
                        }}>
                            Admin Role
                        </div>
                        <select
                            value={formData.roleType}
                            onChange={(e) => setFormData({ ...formData, roleType: e.target.value })}
                            style={{
                                background: "rgba(59, 130, 246, 0.8)",
                                border: "none",
                                borderRadius: "8px",
                                padding: "1rem",
                                color: "white",
                                fontSize: "1.1rem",
                                width: "100%",
                                appearance: "none",
                                outline: "none"
                            }}
                        >
                            {roleTypes.map(r => <option key={r} value={r} style={{ background: "rgba(59, 130, 246, 0.9)" }}>{r}</option>)}
                        </select>
                    </div>

                    <div style={{ marginTop: "3rem" }}>
                        <button type="submit" className="btn-primary" style={{ padding: "1rem 6rem", background: "rgba(59, 130, 246, 0.9)", fontSize: "1.2rem" }} disabled={loading}>
                            {loading ? "Signing Up..." : "Sign Up"}
                        </button>
                    </div>
                </form>

                <div style={{ marginTop: "2rem" }}>
                    <Link href="/login/admin" style={{ color: "rgba(59, 130, 246, 1)", fontWeight: "600" }}>
                        Already have an admin account? Login
                    </Link>
                </div>
            </div>
        </main>
    );
}
