"use client";

import { useState } from "react";
import Link from "next/link";

export default function UserSignupPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, role: "USER" }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Signup failed");
            }

            console.log("User signed up successfully:", data);
            window.location.href = "/login/user";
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
            background: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
            padding: "2rem"
        }}>
            <div style={{ width: "100%", maxWidth: "800px", display: "flex", justifyContent: "space-between", marginBottom: "2rem" }}>
                <button className="btn-primary" style={{ padding: "0.5rem 2rem" }}>Chart</button>
                <button className="btn-primary" onClick={() => window.history.back()} style={{ padding: "0.5rem 2rem" }}>Back</button>
            </div>

            <div className="glass-card" style={{ width: "100%", maxWidth: "800px", textAlign: "center" }}>
                <div style={{
                    background: "rgba(59, 130, 246, 0.4)",
                    padding: "1rem",
                    borderRadius: "8px",
                    marginBottom: "3rem",
                    color: "white",
                    fontWeight: "600",
                    fontSize: "1.25rem"
                }}>
                    Event Management System
                </div>

                {error && <div style={{ color: "#ff4d4d", marginBottom: "1rem", background: "rgba(255, 77, 77, 0.1)", padding: "0.5rem", borderRadius: "4px" }}>{error}</div>}

                <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "600px", margin: "0 auto" }}>
                    {["Name", "Email", "Password"].map((field) => (
                        <div key={field} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "1rem", alignItems: "center" }}>
                            <div style={{
                                background: "var(--primary)",
                                color: "white",
                                padding: "0.75rem",
                                borderRadius: "8px",
                                fontWeight: "600",
                                textAlign: "center"
                            }}>
                                {field}
                            </div>
                            <input
                                type={field === "Password" ? "password" : "text"}
                                placeholder="User"
                                value={formData[field.toLowerCase() as keyof typeof formData]}
                                onChange={(e) => setFormData({ ...formData, [field.toLowerCase()]: e.target.value })}
                                style={{
                                    background: "rgba(59, 130, 246, 0.2)",
                                    border: "1px solid var(--primary)",
                                    borderRadius: "8px",
                                    padding: "0.75rem",
                                    color: "white",
                                    fontSize: "1rem"
                                }}
                            />
                        </div>
                    ))}

                    <div style={{ marginTop: "2rem" }}>
                        <button type="submit" className="btn-primary" style={{ padding: "0.75rem 4rem" }} disabled={loading}>
                            {loading ? "Signing Up..." : "Sign Up"}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}
