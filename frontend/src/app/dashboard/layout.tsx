"use server";

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { DashboardSidebar } from "~/components/dashboard-sidebar";
import NavHeader from "~/components/nav-header";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await db.user.findUniqueOrThrow({
    where: { id: session.user.id },
    select: { credits: true, email: true },
  });

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <DashboardSidebar credits={user.credits} />
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <NavHeader credits={user.credits} email={user.email} />
        <main className="flex-1 overflow-auto px-6 py-6">{children}</main>
      </div>
    </div>
  );
}