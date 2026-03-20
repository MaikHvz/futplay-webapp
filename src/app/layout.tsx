import type { Metadata } from "next";
import  SideNavBar from "@/components/SideNavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "FutPlay | Atrévete a jugar",
  description: "Plataforma integral y EdTech para academia de fútbol",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="flex h-screen overflow-hidden bg-[#F3F4F6]">
        {/* Aquí integramos el componente que acabas de crear */}
        <SideNavBar />

        {/* Aquí es donde se inyectará el contenido de tus páginas (page.tsx) */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </body>
    </html>
  );
}