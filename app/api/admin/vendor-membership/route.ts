import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function getEndDate(duration: string): Date {
    const now = new Date();
    if (duration === "ONE_YEAR") {
        return new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
    }
    if (duration === "TWO_YEARS") {
        return new Date(now.getFullYear() + 2, now.getMonth(), now.getDate());
    }
    // SIX_MONTHS default
    return new Date(now.getFullYear(), now.getMonth() + 6, now.getDate());
}

function generateMembershipNumber(): string {
    return "VM-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
}

// GET /api/admin/vendor-membership — list all vendor memberships
export async function GET() {
    try {
        const memberships = await prisma.membership.findMany({
            orderBy: { createdAt: "desc" },
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
        });
        return NextResponse.json(memberships);
    } catch (error: any) {
        return NextResponse.json({ error: "Failed to fetch memberships", details: error.message }, { status: 500 });
    }
}

// POST /api/admin/vendor-membership — create a new membership
export async function POST(req: Request) {
    try {
        const { vendorId, duration } = await req.json();
        if (!vendorId || !duration) {
            return NextResponse.json({ error: "vendorId and duration are required" }, { status: 400 });
        }

        // Check if membership already exists for this vendor
        const existing = await prisma.membership.findUnique({ where: { userId: vendorId } });
        if (existing) {
            return NextResponse.json({ error: "Membership already exists for this vendor" }, { status: 400 });
        }

        const membership = await prisma.membership.create({
            data: {
                membershipNumber: generateMembershipNumber(),
                userId: vendorId,
                duration,
                endDate: getEndDate(duration),
                status: "ACTIVE",
            },
        });
        return NextResponse.json({ message: "Membership created", membership }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: "Failed to create membership", details: error.message }, { status: 500 });
    }
}

// PATCH /api/admin/vendor-membership — update membership status
export async function PATCH(req: Request) {
    try {
        const { membershipId, status } = await req.json();
        if (!membershipId || !status) {
            return NextResponse.json({ error: "membershipId and status are required" }, { status: 400 });
        }

        const membership = await prisma.membership.update({
            where: { id: membershipId },
            data: { status },
        });
        return NextResponse.json({ message: "Membership updated", membership });
    } catch (error: any) {
        return NextResponse.json({ error: "Failed to update membership", details: error.message }, { status: 500 });
    }
}
