import { prisma } from "@/lib/prisma";

// Local development workspace only. Replace this with the authenticated session user
// before exposing the API to a network or deploying it.
export const localUserId = process.env.LOCAL_USER_ID ?? "smartbudget-local-user";

export async function ensureLocalWorkspace() {
  const user = await prisma.user.upsert({
    where: { id: localUserId },
    update: {},
    create: {
      id: localUserId,
      name: "Local user",
      email: "local@smartbudget.test",
    },
  });

  const wallet = await prisma.wallet.upsert({
    where: { userId_name: { userId: user.id, name: "Everyday" } },
    update: {},
    create: { userId: user.id, name: "Everyday", currency: "INR" },
  });

  return { user, wallet };
}
