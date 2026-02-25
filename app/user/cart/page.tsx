"use client";

import { useState } from "react";
import Link from "next/link";

export default function UserCartPage() {
    const [items, setItems] = useState([
        { id: "1", name: "Catering Service - Gold Package", price: 5000, vendor: "FineDine" },
        { id: "2", name: "Lush Florals Decoration", price: 2000, vendor: "BloomBox" }
    ]);

    const total = items.reduce((sum, item) => sum + item.price, 0);

    return (
        <main style={{ minHeight: "100vh", padding: "4rem 2rem", maxWidth: "900px", margin: "0 auto" }}>
            <h2 className="gradient-text" style={{ marginBottom: "3rem" }}>Your Shopping Cart</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {items.map(item => (
                    <div key={item.id} className="glass-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                            <h4 style={{ marginBottom: "0.25rem" }}>{item.name}</h4>
                            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.5)" }}>Vendor: {item.vendor}</p>
                        </div>
                        <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Rs. {item.price}</div>
                            <button
                                onClick={() => setItems(items.filter(i => i.id !== item.id))}
                                style={{ color: "#ff4d4d", fontSize: "0.85rem" }}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}

                <div style={{ marginTop: "2rem", borderTop: "1px solid var(--card-border)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <h3 style={{ marginBottom: "0.5rem" }}>Total Amount</h3>
                        <p style={{ color: "rgba(255,255,255,0.6)" }}>Proceed to payment to confirm your items.</p>
                    </div>
                    <div style={{ fontSize: "2rem", fontWeight: "800" }}>Rs. {total}</div>
                </div>

                <div style={{ display: "flex", gap: "1.5rem", marginTop: "2rem" }}>
                    <button className="btn-primary" style={{ flex: 1 }}>Proceed to Payment</button>
                    <button className="btn-primary" style={{ flex: 1, background: "rgba(255,255,255,0.05)", color: "white" }}>Cancel</button>
                </div>
            </div>
        </main>
    );
}
