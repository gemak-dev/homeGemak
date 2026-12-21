import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GEMAK — Desarrollo de Software a Medida | gemak.dev",
  description:
    "Estudio de desarrollo de software en República Dominicana para empresas, emprendedores y particulares.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-DO">
      <body>{children}</body>
    </html>
  );
}
