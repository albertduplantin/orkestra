import { Sidebar } from "@/components/dashboard/sidebar";
import { getUserAssociations, syncUser } from "@/db/queries";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  await syncUser();
  const associations = await getUserAssociations(userId);

  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
      <Sidebar associations={associations} />
      <div className="flex flex-col">
        {children}
      </div>
    </div>
  );
}