"use client";

import { useState } from "react";
import Link from "next/link";

export default function VendorLoginPage() {
    const [userId, setUserId] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: userId, password, role: "VENDOR" }), // userId variable holds the email
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Login failed");
            }

            console.log("Vendor logged in successfully:", data);
            window.location.href = "/vendor/dashboard";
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
                <button className="btn-primary" style={{ padding: "0.5rem 2rem" }}>CHART</button>
                <button className="btn-primary" onClick={() => window.history.back()} style={{ padding: "0.5rem 2rem" }}>BACK</button>
            </div>

            <div className="glass-card" style={{ width: "100%", maxWidth: "800px", textAlign: "center" }}>
                <div style={{
                    background: "var(--primary)",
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

                <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "600px", margin: "0 auto" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "1rem", alignItems: "center" }}>
                        <div style={{
                            background: "var(--primary)",
                            color: "white",
                            padding: "0.75rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            textAlign: "center"
                        }}>
                            User Id
                        </div>
                        <input
                            type="text"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            placeholder="Vendor"
                            style={{
                                background: "rgba(59, 130, 246, 0.2)",
                                border: "1px solid var(--primary)",
                                borderRadius: "8px",
                                padding: "0.75rem",
                                color: "white",
                                fontSize: "1rem",
                                outline: "none"
                            }}
                        />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "1rem", alignItems: "center" }}>
                        <div style={{
                            background: "var(--primary)",
                            color: "white",
                            padding: "0.75rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            textAlign: "center"
                        }}>
                            Password
                        </div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Vendor"
                            style={{
                                background: "rgba(59, 130, 246, 0.2)",
                                border: "1px solid var(--primary)",
                                borderRadius: "8px",
                                padding: "0.75rem",
                                color: "white",
                                fontSize: "1rem",
                                outline: "none"
                            }}
                        />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", marginTop: "2rem" }}>
                        <div style={{ display: "flex", gap: "2rem" }}>
                            <Link href="/" className="btn-primary" style={{ background: "#4a4a4a", color: "white", padding: "0.75rem 3rem" }}>
                                Cancel
                            </Link>
                            <button type="submit" className="btn-primary" style={{ background: "#6a6a6a", padding: "0.75rem 3rem" }} disabled={loading}>
                                {loading ? "Logging in..." : "Login"}
                            </button>
                        </div>
                        <Link href="/signup/vendor" style={{ color: "rgba(59, 130, 246, 1)", fontWeight: "600", marginTop: "0.5rem" }}>
                            Don't have a vendor account? Sign Up
                        </Link>
                    </div>
                </form>
            </div>
        </main>
    );
}
