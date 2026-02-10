import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HireFlow - Effortless HR Solutions",
  description: "Streamline HR, boost productivity, and simplify workforce management.",
  icons: {
    icon: "/images/Briefcase.png",
    apple: "/images/Briefcase.png",
  },
};

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GlobalClient } from "@/components/GlobalClient";
import { AOSProvider } from "@/components/AOSProvider";

// ... imports
import { client } from "../../tina/__generated__/client";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerData = await client.queries.global({ relativePath: "header.json" });
  const footerData = await client.queries.global({ relativePath: "footer.json" });

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${geistSans.variable} antialiased font-sans`}
      >
        <AOSProvider>
          <GlobalClient
            header={{
              query: headerData.query,
              variables: headerData.variables,
              data: headerData.data as any,
            }}
            footer={{
              query: footerData.query,
              variables: footerData.variables,
              data: footerData.data as any,
            }}
          >
            <main className="pt-[103px]">
              {children}
            </main>
          </GlobalClient>
        </AOSProvider>
      </body>
    </html>
  );
}
