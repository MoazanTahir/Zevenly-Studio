import { redirect } from "next/navigation";
import { getAuthenticatedAdmin } from "@/lib/auth/session";
import { LeadsManager } from "@/components/admin/LeadsManager";

export const metadata = {
  title: "Operations Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return <LeadsManager adminEmail={admin.email} />;
}