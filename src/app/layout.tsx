import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Territorio App",
  description: "Gestiona tu territorio y registra actividades",
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-PE">
      <body className="bg-neutral-50">
        <div className="w-full h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
