import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barbershop Ildo | Frizerski salon Sarajevo",
  description:
    "Barbershop Ildo – vaš frizerski salon u Sarajevu. Šišanje, brijanje, njega brade. Kvalitet i atmosfera na jednom mjestu.",
  openGraph: {
    title: "Barbershop Ildo | Frizerski salon Sarajevo",
    description:
      "Barbershop Ildo – vaš frizerski salon u Sarajevu. Šišanje, brijanje, njega brade.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs">
      <body className="antialiased min-h-screen bg-[var(--bg-dark)] text-[var(--barber-white)]">
        {children}
      </body>
    </html>
  );
}
