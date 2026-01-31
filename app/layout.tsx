import "./globals.css";
import Header from "../components/Header";
import Footer from "@/components/Footer";
import Navbar from "@/components/navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#F4F7FB] text-slate-900 text-gray-900 antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="min-h-screen">
          <div className="flex-1 max-w-7xl mx-auto px-4 py-12">

            {children}

          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
