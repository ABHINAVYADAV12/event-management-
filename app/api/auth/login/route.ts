import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { email, password, role } = await req.json();

        if (!prisma) {
            return NextResponse.json({ error: "Database configuration error. Please check your .env file." }, { status: 500 });
        }

        if (!email || !password) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Find the user
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        // Check if role matches
        if (role && user.role !== role) {
            return NextResponse.json({ error: "Unauthorized role access" }, { status: 403 });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        // In a real app, you'd create a JWT or session here
        return NextResponse.json({
            message: "Login successful",
            user: { id: user.id, email: user.email, role: user.role }
        }, { status: 200 });

    } catch (error: any) {
        console.error("Login error:", error);
        return NextResponse.json({ error: "Internal server error", details: error.message }, { status: 500 });
    }
}
