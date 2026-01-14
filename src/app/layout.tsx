import type { Metadata } from "next";
import "./globals.css";
import { Lato } from "next/font/google";
import Navbar from "@/components/Navbar";
import { cookies } from "next/headers";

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
async function getUser() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  if (!accessToken) return null;

  const res = await fetch("https://techgazzeta.org/iam/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUser();
  return (
    <html lang="en">
      <body
        className={`${lato.className} flex flex-col`} >
        <Navbar user={user} />
        {children}
      </body>
    </html>
  );
}
