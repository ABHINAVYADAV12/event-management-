"use client";

import { useState } from "react";

export default function VendorSignupPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        category: "Catering"
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const categories = ["Catering", "Florist", "Decoration", "Lighting"];

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, role: "VENDOR" }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Signup failed");
            }

            console.log("Vendor signed up successfully:", data);
            window.location.href = "/login/vendor";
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
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
            padding: "2rem"
        }}>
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
                                placeholder="Vendor"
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

                    <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "1rem", alignItems: "center" }}>
                        <div style={{
                            background: "var(--primary)",
                            color: "white",
                            padding: "0.75rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            textAlign: "center"
                        }}>
                            Category
                        </div>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            style={{
                                background: "rgba(59, 130, 246, 0.2)",
                                border: "1px solid var(--primary)",
                                borderRadius: "8px",
                                padding: "0.75rem",
                                color: "white",
                                fontSize: "1rem",
                                width: "100%"
                            }}
                        >
                            {categories.map(c => <option key={c} value={c} style={{ background: "#1a1a1a" }}>{c}</option>)}
                        </select>
                    </div>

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
