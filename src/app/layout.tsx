import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { db } from "@/lib/db";
import { master_league } from "@/schema";
import { count } from "drizzle-orm";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Master League Career Archive",
  description: "Record your PES 2021 careers, clubs, seasons and trophies",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [leaguesCount] = await db.select({ value: count() }).from(master_league);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full md:flex bg-[#06080f] text-slate-200">
        <Suspense fallback={<Sidebar masterLeaguesCount={leaguesCount.value} />}>
          <Sidebar masterLeaguesCount={leaguesCount.value} />
        </Suspense>
        <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
