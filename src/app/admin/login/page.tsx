import { redirect } from "next/navigation";
import { getAuthenticatedAdmin } from "@/lib/auth/session";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const admin = await getAuthenticatedAdmin();
  if (admin) {
    redirect("/admin/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-[#F3EEE3]">
      <AdminLoginForm />
    </main>
  );
}