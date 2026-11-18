import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AiOrb } from "@/components/layout/AiOrb";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <AiOrb />
    </>
  );
}