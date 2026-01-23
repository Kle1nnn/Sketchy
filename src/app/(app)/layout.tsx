import Header from "@/components/header";
import Footer from "@/components/footer";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col px-8 py-4">{children}</main>
      <Footer />
    </div>
  );
}
