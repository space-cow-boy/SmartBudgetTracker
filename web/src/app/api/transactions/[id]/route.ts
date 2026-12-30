import { NextResponse } from "next/server";
import { ensureLocalWorkspace } from "@/lib/local-budget";
import { prisma } from "@/lib/prisma";

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const [{ id }, { user }] = await Promise.all([context.params, ensureLocalWorkspace()]);
    const result = await prisma.transaction.deleteMany({ where: { id, userId: user.id } });
    if (!result.count) return NextResponse.json({ error: "Entry not found." }, { status: 404 });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("Could not delete local transaction", error);
    return NextResponse.json({ error: "Could not delete the entry." }, { status: 500 });
  }
}
