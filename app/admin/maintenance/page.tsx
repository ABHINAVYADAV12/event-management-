"use client";

import Link from "next/link";

export default function AdminMaintenanceMenu() {
    return (
        <main style={{
            minHeight: "100vh",
            padding: "4rem 2rem",
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center"
        }}>
            <header style={{ marginBottom: "4rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ textAlign: "left" }}>
                    <h1 className="gradient-text" style={{ fontSize: "3rem", fontWeight: "800" }}>
                        Admin Maintenance
                    </h1>
                    <p style={{ color: "rgba(255,255,255,0.6)" }}>System Management & Configuration</p>
                </div>
                <button
                    onClick={() => window.location.href = "/"}
                    className="glass-card"
                    style={{ padding: "0.5rem 1.5rem", borderRadius: "8px", height: "fit-content" }}
                >
                    Log Out
                </button>
            </header>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>

                <div className="glass-card">
                    <h2 style={{ marginBottom: "1.5rem" }}>User Management</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <Link href="/admin/users" className="btn-primary">Manage Users</Link>
                        <Link href="/admin/vendors" className="btn-primary" style={{ background: "var(--accent)" }}>Manage Vendors</Link>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 style={{ marginBottom: "1.5rem" }}>Vendor Membership</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <Link href="/admin/vendor-membership/add" className="btn-primary">Add Vendor Membership</Link>
                        <Link href="/admin/vendor-membership/update" className="btn-primary" style={{ background: "var(--accent)" }}>Update Vendor Membership</Link>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: "4rem" }}>
                <Link href="/" style={{ color: "rgba(255,255,255,0.4)" }}>← Back to System Hub</Link>
            </div>
        </main>
    );
}
