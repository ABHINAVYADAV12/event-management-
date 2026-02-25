"use client";

import { useState } from "react";
import Link from "next/link";

export default function UserDashboard() {
    const [showVendorDropdown, setShowVendorDropdown] = useState(false);
    const vendorCategories = ["Catering", "Florist", "Decoration", "Lighting"];

    const handleLogout = () => {
        window.location.href = "/";
    };

    return (
        <main style={{
            minHeight: "100vh",
            background: "#c0c0c0", // Light grey background
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            fontFamily: "sans-serif"
        }}>
            <div style={{
                width: "100%",
                maxWidth: "1000px",
                textAlign: "center"
            }}>
                {/* Header block */}
                <div style={{
                    background: "#4169E1", // Royal Blue
                    padding: "1.5rem",
                    borderRadius: "4px",
                    marginBottom: "4rem",
                    color: "white",
                    fontWeight: "600",
                    fontSize: "1.5rem",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    letterSpacing: "0.1rem"
                }}>
                    WELCOME USER
                </div>

                {/* Primary Buttons Row */}
                <div style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "2.5rem",
                    flexWrap: "wrap",
                    marginBottom: "4rem",
                    position: "relative"
                }}>
                    {/* Vendor Button with Dropdown */}
                    <div
                        style={{ position: "relative" }}
                        onMouseEnter={() => setShowVendorDropdown(true)}
                        onMouseLeave={() => setShowVendorDropdown(false)}
                    >
                        <button style={{
                            background: "#4169E1",
                            color: "white",
                            padding: "1.2rem 2.5rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            minWidth: "160px",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "1rem",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                        }}>
                            Vendor
                        </button>

                        {showVendorDropdown && (
                            <div style={{
                                position: "absolute",
                                left: "-140px",
                                top: "-60px",
                                background: "#ADD8E6", // Light blue as per mockup
                                padding: "1.5rem",
                                borderRadius: "20px",
                                border: "1px solid #c0c0c0",
                                textAlign: "left",
                                minWidth: "150px",
                                zIndex: 10,
                                boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
                            }}>
                                <div style={{ fontWeight: "700", marginBottom: "0.8rem", color: "#333" }}>Drop Down</div>
                                <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#333" }}>
                                    {vendorCategories.map(cat => (
                                        <li key={cat} style={{ marginBottom: "0.4rem", cursor: "pointer" }}>
                                            * {cat}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    <button style={{
                        background: "#4169E1",
                        color: "white",
                        padding: "1.2rem 2.5rem",
                        borderRadius: "8px",
                        fontWeight: "600",
                        minWidth: "160px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "1rem",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }}>
                        Cart
                    </button>
                    <button style={{
                        background: "#4169E1",
                        color: "white",
                        padding: "1.2rem 2.5rem",
                        borderRadius: "8px",
                        fontWeight: "600",
                        minWidth: "160px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "1rem",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }}>
                        Guest List
                    </button>
                    <button style={{
                        background: "#4169E1",
                        color: "white",
                        padding: "1.2rem 2.5rem",
                        borderRadius: "8px",
                        fontWeight: "600",
                        minWidth: "160px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "1rem",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }}>
                        Order Status
                    </button>
                </div>

                {/* Log Out Button */}
                <div style={{ display: "flex", justifyContent: "center" }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            background: "#4169E1",
                            color: "white",
                            padding: "1rem 3rem",
                            borderRadius: "8px",
                            fontWeight: "600",
                            minWidth: "180px",
                            cursor: "pointer",
                            border: "none",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                            fontSize: "1.1rem"
                        }}
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </main>
    );
}
