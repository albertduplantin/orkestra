import { pgTable, serial, text, timestamp, boolean, integer, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const roleEnum = pgEnum('role', ['president', 'treasurer', 'secretary', 'bureau_member', 'ca_member']);
export const statusEnum = pgEnum('status', ['active', 'inactive', 'pending']);

export const organizations = pgTable('organizations', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  stripeCustomerId: text('stripe_customer_id'),
  subscriptionStatus: text('subscription_status').default('active'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const associations = pgTable('associations', {
  id: serial('id').primaryKey(),
  orgId: integer('org_id').references(() => organizations.id).notNull(),
  name: text('name').notNull(),
  bankDetails: text('bank_details'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const profiles = pgTable('profiles', {
  id: text('id').primaryKey(), // Clerk User ID
  email: text('email').notNull(),
  fullName: text('full_name'),
  avatarUrl: text('avatar_url'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const memberships = pgTable('memberships', {
  id: serial('id').primaryKey(),
  userId: text('user_id').references(() => profiles.id).notNull(),
  associationId: integer('association_id').references(() => associations.id).notNull(),
  role: roleEnum('role').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const financeEntries = pgTable('finance_entries', {
  id: serial('id').primaryKey(),
  associationId: integer('association_id').references(() => associations.id).notNull(),
  amount: integer('amount').notNull(), // In cents
  type: text('type').notNull(), // 'income' or 'expense'
  category: text('category').notNull(),
  description: text('description'),
  status: statusEnum('status').default('pending'),
  proofUrl: text('proof_url'),
  date: timestamp('date').defaultNow(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const organizationsRelations = relations(organizations, ({ many }) => ({
  associations: many(associations),
}));

export const associationsRelations = relations(associations, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [associations.orgId],
    references: [organizations.id],
  }),
  memberships: many(memberships),
  financeEntries: many(financeEntries),
}));

export const profilesRelations = relations(profiles, ({ many }) => ({
  memberships: many(memberships),
}));

export const membershipsRelations = relations(memberships, ({ one }) => ({
  user: one(profiles, {
    fields: [memberships.userId],
    references: [profiles.id],
  }),
  association: one(associations, {
    fields: [memberships.associationId],
    references: [associations.id],
  }),
}));

export const financeEntriesRelations = relations(financeEntries, ({ one }) => ({
  association: one(associations, {
    fields: [financeEntries.associationId],
    references: [associations.id],
  }),
}));