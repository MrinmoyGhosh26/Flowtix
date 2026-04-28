import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
    const user = await currentUser();

    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const existingUsers = await db.select().from(usersTable)
        .where(eq(usersTable.email, user.primaryEmailAddress?.emailAddress as string));

    if (existingUsers.length === 0) {
        const data = {
            name: user.fullName ?? '',
            email: user.primaryEmailAddress?.emailAddress as string,
            age: 0,
        };

        const result = await db.insert(usersTable).values(data).returning();
        return NextResponse.json(result[0]);
    }

    return NextResponse.json(existingUsers[0]);
}
