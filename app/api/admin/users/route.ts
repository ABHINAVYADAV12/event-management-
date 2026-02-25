import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/admin/users — list all users
export async function GET() {
    try {
        const users = await prisma.user.findMany({
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
        });
        return NextResponse.json(users);
    } catch (error: any) {
        return NextResponse.json({ error: "Failed to fetch users", details: error.message }, { status: 500 });
    }
}

// DELETE /api/admin/users?id=... — delete a user by ID
export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        if (!id) return NextResponse.json({ error: "User ID required" }, { status: 400 });

        await prisma.user.delete({ where: { id } });
        return NextResponse.json({ message: "User deleted successfully" });
    } catch (error: any) {
        return NextResponse.json({ error: "Failed to delete user", details: error.message }, { status: 500 });
    }
}
