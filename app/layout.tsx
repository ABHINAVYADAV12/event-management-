import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Event Management System",
    description: "Premium Event Management and Membership System",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
