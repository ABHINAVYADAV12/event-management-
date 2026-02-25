"use client";

import { useState } from "react";
import Link from "next/link";

export default function VendorProductManagement() {
    const [products, setProducts] = useState([
        { id: "1", name: "Image Name", price: "Rs/-", image: "Image" }
    ]);

    const handleLogout = () => {
        window.location.href = "/";
    };

    return (
        <main style={{ minHeight: "100vh", background: "#c0c0c0", color: "#000", fontFamily: "sans-serif" }}>
            {/* Header: Royal Blue Bar */}
            <div style={{
                background: "#4169E1",
                padding: "1rem 2rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "white",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
            }}>
                <div style={{ fontSize: "1.25rem", fontWeight: "600" }}>Welcome 'Vendor Name'</div>
                <div style={{ display: "flex", gap: "1rem" }}>
                    {["Product Status", "Request Item", "View Product"].map(text => (
                        <button key={text} style={{
                            background: "white",
                            color: "black",
                            border: "1px solid #4CAF50", // Subtle green border as per mockup
                            padding: "0.5rem 1.5rem",
                            borderRadius: "8px",
                            fontWeight: "500",
                            fontSize: "0.9rem",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        }}>
                            {text}
                        </button>
                    ))}
                    <button
                        onClick={handleLogout}
                        style={{
                            background: "white",
                            color: "black",
                            border: "1px solid #4CAF50",
                            padding: "0.5rem 1.5rem",
                            borderRadius: "8px",
                            fontWeight: "500",
                            fontSize: "0.9rem",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        }}
                    >
                        Log Out
                    </button>
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "350px 1fr", gap: "2rem", padding: "2rem" }}>
                {/* Left Sidebar: Add Product Form (Solid Blue Block) */}
                <div style={{
                    background: "#4169E1",
                    padding: "2.5rem 1.5rem",
                    borderRadius: "4px", // Sharp blocks
                    color: "white",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2rem",
                    height: "fit-content",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
                }}>
                    {["Product Name", "Product Price", "Product Image"].map(label => (
                        <input
                            key={label}
                            type="text"
                            placeholder={label}
                            style={{
                                padding: "1.2rem",
                                borderRadius: "8px",
                                border: "none",
                                background: "#d3d3d3", // Grey placeholder block
                                color: "#000",
                                fontSize: "1rem",
                                textAlign: "center",
                                fontWeight: "600"
                            }}
                        />
                    ))}
                    <div style={{ textAlign: "center", marginTop: "1rem" }}>
                        <button style={{
                            background: "white",
                            color: "#000",
                            padding: "0.8rem 2rem",
                            borderRadius: "8px",
                            fontWeight: "700",
                            width: "auto",
                            fontSize: "1rem",
                            border: "1px solid #ccc",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        }}>
                            Add The Peoduct
                        </button>
                    </div>
                </div>

                {/* Right Area: Product Table Grid */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    {/* Header Row: Blue Blocks */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1.5rem" }}>
                        {["Product Image", "Product Name", "Product Price", "Action"].map(h => (
                            <div key={h} style={{
                                background: "#4169E1",
                                color: "white",
                                padding: "1.2rem",
                                textAlign: "center",
                                fontWeight: "600",
                                borderRadius: "4px",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}>
                                {h}
                            </div>
                        ))}
                    </div>

                    {/* Product Row: Blue Blocks */}
                    {products.map(p => (
                        <div key={p.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1.5rem" }}>
                            <div style={{
                                background: "#4169E1",
                                color: "white",
                                padding: "3rem 1rem",
                                textAlign: "center",
                                borderRadius: "4px",
                                fontSize: "1.2rem",
                                fontWeight: "600",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}>
                                {p.image}
                            </div>
                            <div style={{
                                background: "#4169E1",
                                color: "white",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: "1rem",
                                textAlign: "center",
                                borderRadius: "4px",
                                fontSize: "1.2rem",
                                fontWeight: "600",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}>
                                {p.name}
                            </div>
                            <div style={{
                                background: "#4169E1",
                                color: "white",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: "1rem",
                                textAlign: "center",
                                borderRadius: "4px",
                                fontSize: "1.2rem",
                                fontWeight: "600",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}>
                                {p.price}
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "white", borderRadius: "4px", overflow: "hidden", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
                                <button style={{
                                    background: "#4169E1",
                                    color: "white",
                                    padding: "1.5rem",
                                    border: "none",
                                    flex: 1,
                                    fontWeight: "600",
                                    fontSize: "1rem"
                                }}>
                                    Delete
                                </button>
                                <div style={{ height: "2px", background: "#fff" }}></div>
                                <button style={{
                                    background: "#4169E1",
                                    color: "white",
                                    padding: "1.5rem",
                                    border: "none",
                                    flex: 1,
                                    fontWeight: "600",
                                    fontSize: "1rem"
                                }}>
                                    Update
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
