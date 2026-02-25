"use client";
import Link from "next/link";

export default function UserVendorsBrowserPage() {
    return (
        <main style={{ minHeight: "100vh", background: "#c0c0c0", padding: "2rem", fontFamily: "sans-serif" }}>
            <div style={{
                background: "#4169E1", padding: "1rem 2rem", borderRadius: "4px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginBottom: "2rem"
            }}>
                <span style={{ color: "white", fontWeight: "700", fontSize: "1.3rem" }}>Browse Vendors</span>
                <Link href="/user/dashboard" style={{
                    background: "white", color: "black", padding: "0.5rem 1.5rem",
                    borderRadius: "8px", textDecoration: "none", fontWeight: "600"
                }}>← Back</Link>
            </div>
            <div style={{ textAlign: "center", padding: "4rem", color: "#555", fontSize: "1.2rem" }}>
                Vendor browsing coming soon.
            </div>
        </main>
    );
}
