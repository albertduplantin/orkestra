# Orkestra - Festival Management System (SaaS Platform)

## Vision
A hypermodern, multi-tenant SaaS platform for managing festivals. It supports complex organizational structures where a single festival may be managed by multiple associations. It features AI-assisted management, financial transparency, and subscription-based access.

## Tech Stack
- **Framework:** Next.js 14 (App Router).
- **Language:** TypeScript.
- **Styling:** Tailwind CSS + Shadcn/UI + Framer Motion.
- **Database & Auth:** Supabase (PostgreSQL) with Row Level Security (RLS) for multi-tenancy.
- **Payments:** Stripe (Subscriptions).
- **Deployment:** Vercel.
- **AI:** Vercel AI SDK.

## Core Architecture: Multi-Tenancy & Roles

### Hierarchy
1.  **Platform (Orkestra):** The SaaS provider.
2.  **Organization (Festival):** The subscriber (Tenant).
3.  **Association:** Legal entities managing the festival (e.g., "Association Rock" & "Association Jazz").
    *   *Note:* A festival can have multiple associations. Financials are segregated per association.

### Roles & Permissions (RBAC)
-   **President (Bureau):** Full admin access to the association. Can invite members, manage settings.
-   **Treasurer (Bureau):** Full access to Finance module (Edit/Approve). Read access to others.
-   **Secretary (Bureau):** Full access to Meetings/Docs. Can generate minutes.
-   **Bureau Member:** General management rights, can edit tasks/CRM.
-   **CA Member (Board):** Read-only access to Finance (Transparency). Voting rights on decisions. Read access to Dashboard/Reports.

## Modules

### 1. Dashboard (Command Center)
-   **Multi-view:** Switch between Associations if a user belongs to multiple.
-   **Widgets:** Global Budget (aggregated if allowed), Upcoming Deadlines, Urgent Validations.

### 2. Finance (Ergonomic & Transparent)
-   **View:** "Follow the Money" visual flow.
-   **Features:**
    -   Real-time cash flow.
    -   Budget vs Actuals per Association.
    -   **Treasurer Mode:** Data entry, receipt upload, reconciliation.
    -   **CA Mode:** Read-only visualization, export reports.

### 3. CRM & Sponsors
-   Shared or segregated contact lists between associations (configurable).
-   Sponsor lifecycle tracking.

### 4. Governance & AI
-   **Meetings:** AI-generated minutes from notes/audio.
-   **Decisions:** Voting system for CA members.
-   **Communication:** Synthesis of external chat logs (WhatsApp/Telegram).

### 5. SaaS Features
-   **Onboarding:** Create Festival -> Create Association -> Invite Members.
-   **Billing:** Stripe Checkout for monthly/yearly subscriptions per Festival.

## Database Schema (Multi-tenant)
-   `organizations` (id, name, stripe_customer_id, subscription_status)
-   `associations` (id, org_id, name, bank_details)
-   `profiles` (id, email, full_name, avatar_url)
-   `memberships` (user_id, association_id, role [president, treasurer, secretary, bureau, ca_member])
-   `finance_entries` (id, association_id, amount, type, category, status, proof_url)
-   `contacts` (id, association_id, name, type, status)

## Next Steps
1.  Initialize Next.js project.
2.  Setup Supabase with RLS policies for multi-tenancy.
3.  Implement Authentication & Onboarding Flow.