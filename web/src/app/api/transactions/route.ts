import { NextResponse } from "next/server";
import { BudgetBucket, TransactionKind } from "@/generated/prisma/client";
import { ensureLocalWorkspace } from "@/lib/local-budget";
import { prisma } from "@/lib/prisma";

const buckets = ["GROWTH", "STABILITY", "ESSENTIALS", "REWARDS"] as const;
const split: Record<(typeof buckets)[number], number> = {
  GROWTH: 25,
  STABILITY: 15,
  ESSENTIALS: 50,
  REWARDS: 10,
};

export async function GET() {
  try {
    const { user, wallet } = await ensureLocalWorkspace();
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const entries = await prisma.transaction.findMany({
      where: { userId: user.id, occurredOn: { gte: monthStart, lt: monthEnd } },
      include: { category: true },
      orderBy: [{ occurredOn: "desc" }, { createdAt: "desc" }],
    });

    const incomeMinor = entries.filter((entry) => entry.kind === "INCOME")
      .reduce((sum, entry) => sum + entry.amountMinor, 0n);
    const spentByBucket = Object.fromEntries(buckets.map((bucket) => [
      bucket,
      entries.filter((entry) => entry.kind === "EXPENSE" && entry.category.bucket === bucket)
        .reduce((sum, entry) => sum + entry.amountMinor, 0n),
    ])) as Record<(typeof buckets)[number], bigint>;

    return NextResponse.json({
      walletId: wallet.id,
      incomeMinor: incomeMinor.toString(),
      buckets: buckets.map((bucket) => ({
        key: bucket,
        label: bucket[0] + bucket.slice(1).toLowerCase(),
        percent: split[bucket],
        targetMinor: (incomeMinor * BigInt(split[bucket]) / 100n).toString(),
        spentMinor: spentByBucket[bucket].toString(),
      })),
      transactions: entries.map((entry) => ({
        id: entry.id,
        description: entry.description || entry.category.name,
        category: entry.category.name,
        bucket: entry.category.bucket,
        kind: entry.kind,
        amountMinor: entry.amountMinor.toString(),
        occurredOn: entry.occurredOn.toISOString().slice(0, 10),
      })),
    });
  } catch (error) {
    console.error("Could not load local budget", error);
    return NextResponse.json({ error: "Could not load the budget. Check that the local database is running." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const kind = body.kind === "INCOME" ? TransactionKind.INCOME : TransactionKind.EXPENSE;
    const amount = Number(body.amount);
    const name = String(body.category ?? "").trim().slice(0, 48);
    const description = String(body.description ?? "").trim().slice(0, 120);
    const bucket = buckets.includes(body.bucket) ? body.bucket as BudgetBucket : BudgetBucket.OTHER;
    const date = typeof body.occurredOn === "string" ? new Date(`${body.occurredOn}T12:00:00`) : new Date();
    if (!Number.isFinite(amount) || amount <= 0 || amount > 100_000_000 || !name || Number.isNaN(date.valueOf())) {
      return NextResponse.json({ error: "Enter a valid amount, category, and date." }, { status: 400 });
    }

    const { user, wallet } = await ensureLocalWorkspace();
    const category = await prisma.category.upsert({
      where: { userId_name_kind: { userId: user.id, name, kind } },
      update: { bucket: kind === "EXPENSE" ? bucket : BudgetBucket.OTHER },
      create: { userId: user.id, name, kind, bucket: kind === "EXPENSE" ? bucket : BudgetBucket.OTHER },
    });
    const transaction = await prisma.transaction.create({
      data: {
        userId: user.id,
        walletId: wallet.id,
        categoryId: category.id,
        kind,
        amountMinor: BigInt(Math.round(amount * 100)),
        currency: wallet.currency,
        occurredOn: date,
        description,
      },
    });
    return NextResponse.json({ id: transaction.id }, { status: 201 });
  } catch (error) {
    console.error("Could not save local transaction", error);
    return NextResponse.json({ error: "Could not save the entry." }, { status: 500 });
  }
}
