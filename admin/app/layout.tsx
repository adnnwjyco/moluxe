import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";

import { ToasterProvider } from "@/providers/toast-provider";
import { ModalProvider } from "@/providers/modal-provider";

const pjktsans = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "BE Moluxe",
  description: "Moluxe adalah platform jual-beli online berbasis kesepakatan menikah antara kedua user.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={pjktsans.className}>
          <ToasterProvider />
          <ModalProvider />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
