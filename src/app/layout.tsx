import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JusCash Dash",
  description: "Dashboard de performance de campanhas e funil de vendas da JusCash",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
