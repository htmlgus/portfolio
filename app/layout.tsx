import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function assetPath(path: `/${string}`) {
  return `${basePath}${path}`;
}

export const metadata: Metadata = {
  title: "Gustavo Silva | Desenvolvedor de Software Full Stack",
  description:
    "Portfolio de Gustavo Silva, Desenvolvedor de Software Full Stack com experiência em React, React Native, Next.js, Node.js, PostgreSQL e GraphQL.",
  icons: {
    icon: [
      { url: assetPath("/favicon.ico"), sizes: "any" },
      { url: assetPath("/gs-favicon-circular.png"), type: "image/png", sizes: "1024x1024" }
    ],
    apple: [{ url: assetPath("/gs-favicon-circular.png"), type: "image/png", sizes: "1024x1024" }]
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
