import type { Metadata } from "next";
import "./globals.css";
import { Lato } from "next/font/google";
import Navbar from "@/components/Navbar";
import UserBootstrap from "../UserBootstrap";
import LayoutWrapper from "@/components/LayoutWrapper";

const lato = Lato({
  subsets: ['latin'],
  weight: ["100", "300", "400", "700", "900"], 
  variable: '--font-lato',
})

export const metadata: Metadata = {
  title: "PropertyHub",
  description: `PropertyHub is a modern building management platform for residents and admins
   to manage buildings, tickets, community updates, access control, and notifications.`,
   icons: {
    icon: 'images/icon.png'
   }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lato.className} flex flex-col`} >
        <UserBootstrap>
          <LayoutWrapper>
          {children}
        </LayoutWrapper>
        </UserBootstrap>
      </body>
    </html>
  );
}
