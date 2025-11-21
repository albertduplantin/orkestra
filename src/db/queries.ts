import { db } from './index';
import { profiles, organizations, associations, memberships, financeEntries } from './schema';
import { eq } from 'drizzle-orm';
import { auth, currentUser } from '@clerk/nextjs/server';
import 'server-only';

export async function getUserProfile() {
  const user = await currentUser();
  if (!user) return null;

  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.id, user.id),
  });

  return profile;
}

export async function syncUser() {
  const user = await currentUser();
  if (!user) return null;

  const existingProfile = await db.query.profiles.findFirst({
    where: eq(profiles.id, user.id),
  });

  if (!existingProfile) {
    await db.insert(profiles).values({
      id: user.id,
      email: user.emailAddresses[0].emailAddress,
      fullName: `${user.firstName} ${user.lastName}`,
      avatarUrl: user.imageUrl,
    });
  }

  return user;
}

export async function getUserAssociations(userId: string) {
  const userMemberships = await db.query.memberships.findMany({
    where: eq(memberships.userId, userId),
    with: {
      association: true,
    },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return userMemberships.map((m: any) => ({
    ...m.association,
    role: m.role,
  }));
}

export async function createOrganization(name: string, userId: string) {
  // 1. Create Organization
  const [newOrg] = await db.insert(organizations).values({
    name,
  }).returning();

  // 2. Create Default Association
  const [newAssoc] = await db.insert(associations).values({
    orgId: newOrg.id,
    name: `${name} - Main`,
  }).returning();

  // 3. Add User as President
  await db.insert(memberships).values({
    userId,
    associationId: newAssoc.id,
    role: 'president',
  });

  return newOrg;
}
export async function getFinanceEntries(associationId: number) {
  return await db.query.financeEntries.findMany({
    where: eq(financeEntries.associationId, associationId),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    orderBy: (entries: any, { desc }: any) => [desc(entries.date)],
  });
}

export async function createFinanceEntry(data: {
  associationId: number;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
}) {
  return await db.insert(financeEntries).values(data).returning();
}