import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'], 
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: "PropertyHub",
  description: `PropertyHub is a modern building management platform for residents and admins
   to manage buildings, tickets, community updates, access control, and notifications.`,
   icons: {
    icon: 'images/icon.png'
   }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={poppins.className}>
        {children}
      </body>
    </html>
  );
}
