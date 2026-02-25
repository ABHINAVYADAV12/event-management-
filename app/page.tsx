import Link from "next/link";

export default function Home() {
    return (
        <main style={{ padding: "4rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
            <header style={{ marginBottom: "4rem", textAlign: "center" }}>
                <h1 className="gradient-text" style={{ fontSize: "3.5rem", fontWeight: "800", marginBottom: "1rem" }}>
                    Event Management System
                </h1>
                <p style={{ fontSize: "1.25rem", color: "rgba(255,255,255,0.6)" }}>
                    Manage events, memberships, and transactions with ease.
                </p>
            </header>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
                <div className="glass-card">
                    <h2 style={{ marginBottom: "1rem" }}>Admin Portal</h2>
                    <p style={{ marginBottom: "2rem", color: "rgba(255,255,255,0.7)" }}>
                        System maintenance, membership management, and vendor oversight.
                    </p>
                    <Link href="/login/admin" className="btn-primary" style={{ display: "inline-block" }}>
                        Admin Login
                    </Link>
                </div>

                <div className="glass-card">
                    <h2 style={{ marginBottom: "1rem" }}>Vendor Portal</h2>
                    <p style={{ marginBottom: "2rem", color: "rgba(255,255,255,0.7)" }}>
                        Manage your service items, track transactions, and view product status.
                    </p>
                    <Link href="/login/vendor" className="btn-primary" style={{ display: "inline-block" }}>
                        Vendor Login
                    </Link>
                </div>

                <div className="glass-card">
                    <h2 style={{ marginBottom: "1rem" }}>User Portal</h2>
                    <p style={{ marginBottom: "2rem", color: "rgba(255,255,255,0.7)" }}>
                        Browse vendors, manage your cart, and track your event requests.
                    </p>
                    <Link href="/login/user" className="btn-primary" style={{ display: "inline-block" }}>
                        User Login
                    </Link>
                </div>
            </div>
        </main>
    );
}
