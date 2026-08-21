import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gustavo Silva | Desenvolvedor Web",
  description: "Portfolio de Gustavo Silva, Desenvolvedor Web e Front-end Developer.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/gs-favicon-circular.png", type: "image/png", sizes: "1024x1024" }
    ],
    apple: [{ url: "/gs-favicon-circular.png", type: "image/png", sizes: "1024x1024" }]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
