import {
  LayoutGrid,
  Plus,
  Trophy,
  Calendar,
  Shield,
  Layers,
  ChevronRight,
} from "lucide-react";
import { db } from "@/lib/db";
import { master_league, season, club, trophy } from "@/schema";
import { count, desc, eq } from "drizzle-orm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OverviewCard } from "@/components/OverviewCard";
import { LeagueCard } from "@/components/LeagueCard";
import { StaticLeagueCard } from "@/components/StaticLeagueCard";
import Link from "next/link";

export default async function Home() {
  // Fetch stats
  const [leaguesCount] = await db.select({ value: count() }).from(master_league);
  const [seasonsCount] = await db.select({ value: count() }).from(season);
  const [clubsCount] = await db.select({ value: count() }).from(club);
  const [trophiesCount] = await db.select({ value: count() }).from(trophy);

  // Fetch recent leagues using a standard select, since relational queries
  // require Drizzle relations and a schema-typed database instance.
  const recentLeagues = await db
    .select()
    .from(master_league)
    .orderBy(desc(master_league.id))
    .limit(3);

  return (
    <main className="flex-1 p-4 space-y-6 sm:p-6 sm:space-y-8 lg:p-8 max-w-(--breakpoint-2xl) mx-auto w-full">
      {/* Top Header / Breadcrumbs */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span>Workspace</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white font-medium">Home</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#1a1c2e] to-[#0d0f1a] border border-[#23263d] p-6 sm:rounded-3xl sm:p-8 lg:p-12">
        <div className="relative z-10 max-w-xl">
          <Badge className="bg-[#2d304d] text-indigo-300 hover:bg-[#2d304d] border-none px-3 py-1 mb-6 text-[10px] font-bold tracking-wider uppercase">
            PES 2021 Archive
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Your Master League <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-400">career archive</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg mb-8 leading-relaxed">
            Record your PES 2021 careers, clubs, seasons and trophies.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
             <Link href="/dashboard">
              <Button className="w-full cursor-pointer sm:w-auto bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl px-6 h-12 font-semibold shadow-lg shadow-indigo-500/20 border-none">
                <LayoutGrid className="w-4 h-4 mr-2" />
              Dashboard
              </Button>
            </Link>
            <Link href="/master-leagues/create">
              <Button variant="outline" className="w-full cursor-pointer sm:w-auto bg-[#161b30]/50 border-[#23263d] hover:bg-[#1c223d] text-white rounded-xl px-6 h-12 font-semibold">
                <Plus className="w-4 h-4 mr-2" />
                New league
              </Button>
            </Link>
          </div>
        </div>

        {/* Trophy Illustration (Simplified representation) */}
        <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 hidden lg:block w-[50%] h-full">
           <div className="relative w-full h-full">
              {/* This would be an image or SVG as in the reference */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                 <div className="w-100 h-100 rounded-full border border-indigo-500/30 rotate-12" />
                 <div className="absolute w-87.5 h-87.5 rounded-full border border-indigo-500/20 -rotate-12" />
              </div>
              <div className="absolute right-[20%] top-1/2 -translate-y-1/2 text-yellow-500">
                 <Trophy className="w-48 h-48 drop-shadow-[0_0_30px_rgba(234,179,8,0.3)]" />
              </div>
           </div>
        </div>
      </section>

      {/* Archive Overview */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-white">Archive overview</h2>
          <p className="text-sm text-slate-500">A snapshot of your saved careers.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <OverviewCard icon={Layers} label="Master Leagues" value={leaguesCount.value} iconBg="bg-[#1a1c2e]" iconColor="text-indigo-400" />
          <OverviewCard icon={Calendar} label="Seasons" value={seasonsCount.value} iconBg="bg-[#1a2e2a]" iconColor="text-emerald-400" />
          <OverviewCard icon={Shield} label="Clubs" value={clubsCount.value} iconBg="bg-[#2e231a]" iconColor="text-orange-400" />
          <OverviewCard icon={Trophy} label="Trophies" value={trophiesCount.value} iconBg="bg-[#2e1a26]" iconColor="text-pink-400" />
        </div>
      </section>

      {/* Master Leagues Section */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Master Leagues</h2>
            <p className="text-sm text-slate-500">Browse and manage your saved careers.</p>
          </div>
          <Link href="/master-leagues/create">
            <Button className="w-full cursor-pointer sm:w-auto bg-[#141a2e] border border-[#1e2640] hover:bg-[#1c2440] text-indigo-300 rounded-xl px-4 h-10 text-sm font-semibold">
              <Plus className="w-4 h-4 mr-2" />
            New league
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Static placeholders if no data yet, or map data */}
          {recentLeagues.length > 0 ? (
            recentLeagues.map((league) => (
              <LeagueCard key={league.id} league={league} />
            ))
          ) : (
             <>
               <StaticLeagueCard
                status="In progress"
                title="Campeonato Paranaense 2027"
                patch="Brazil Patch 2027"
                seasons={3}
                trophies={2}
                clubs={2}
                statusColor="bg-indigo-500/20 text-indigo-300"
               />
               <StaticLeagueCard
                status="Ongoing"
                title="Brasileiro Série D 2028"
                patch="South America Patch"
                seasons={4}
                trophies={1}
                clubs={1}
                statusColor="bg-emerald-500/20 text-emerald-300"
               />
               <StaticLeagueCard
                status="Finished"
                title="Liga Argentina 2026"
                patch="Argentina Patch"
                seasons={1}
                trophies={1}
                clubs={2}
                statusColor="bg-slate-500/20 text-slate-300"
               />
             </>
          )}
        </div>
      </section>

      <footer className="pt-8 pb-4 flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center text-[11px] text-slate-600 border-t border-[#1a2035]">
        <span>Master League Archive</span>
      </footer>
    </main>
  );
}

