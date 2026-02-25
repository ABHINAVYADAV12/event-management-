"use client";

import Link from "next/link";

export default function VendorDashboard() {
    const handleLogout = () => {
        window.location.href = "/";
    };

    return (
        <main style={{
            minHeight: "100vh",
            background: "#4169E1", // High contrast blue background
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem"
        }}>
            <div style={{
                width: "100%",
                maxWidth: "1000px",
                textAlign: "center"
            }}>
                {/* Header block */}
                <div style={{
                    background: "#D3D3D3", // Silver/Light Grey block
                    padding: "2rem",
                    borderRadius: "8px",
                    marginBottom: "4rem",
                    color: "black",
                    fontWeight: "600",
                    fontSize: "1.8rem",
                    border: "1px solid #A9A9A9",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                }}>
                    Welcome<br />Vendor
                </div>

                {/* Buttons row */}
                <div style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "1.5rem",
                    flexWrap: "wrap"
                }}>
                    <Link href="/vendor/items" style={{
                        background: "#D3D3D3",
                        color: "black",
                        padding: "1rem 2rem",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "600",
                        minWidth: "180px",
                        textAlign: "center",
                        border: "1px solid #A9A9A9",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }}>
                        Your Item
                    </Link>
                    <Link href="/vendor/items" style={{
                        background: "#D3D3D3",
                        color: "black",
                        padding: "1rem 2rem",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "600",
                        minWidth: "180px",
                        textAlign: "center",
                        border: "1px solid #A9A9A9",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }}>
                        Add New Item
                    </Link>
                    <Link href="/vendor/transactions" style={{
                        background: "#D3D3D3",
                        color: "black",
                        padding: "1rem 2rem",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "600",
                        minWidth: "180px",
                        textAlign: "center",
                        border: "1px solid #A9A9A9",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }}>
                        Transection
                    </Link>
                    <button
                        onClick={handleLogout}
                        style={{
                            background: "#D3D3D3",
                            color: "black",
                            padding: "1rem 2rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            minWidth: "180px",
                            cursor: "pointer",
                            border: "1px solid #A9A9A9",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                            fontSize: "1rem"
                        }}
                    >
                        LogOut
                    </button>
                </div>
            </div>
        </main>
    );
}
