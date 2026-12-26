import {
  Trophy,
  Calendar,
  Shield,
  Layers,
  ChevronRight,
} from "lucide-react";
import { db } from "@/lib/db";
import { master_league, season, club, trophy } from "@/schema";
import { count, desc } from "drizzle-orm";
import { Badge } from "@/components/ui/badge";
import { LeagueCard } from "@/components/LeagueCard";
import { OverviewCard } from "@/components/OverviewCard";

export default async function Dashboard() {
  // Fetch stats
  const [leaguesCount] = await db.select({ value: count() }).from(master_league);
  const [seasonsCount] = await db.select({ value: count() }).from(
    master_league
  );
  const [clubsCount] = await db.select({ value: count() }).from(club);
  const [trophiesCount] = await db.select({ value: count() }).from(trophy);

  // Fetch all master leagues for the dashboard list
  const masterLeagues = await db
    .select()
    .from(master_league)
    .orderBy(desc(master_league.id));

  return (
    <main className="flex-1 p-4 space-y-6 sm:p-6 sm:space-y-8 lg:p-8 max-w-(--breakpoint-2xl) mx-auto w-full">
      {/* Top Header / Breadcrumbs */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span>Workspace</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white font-medium">Dashboard</span>
        </div>
      </header>

      {/* Stats Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <OverviewCard
          icon={Layers}
          label="Master Leagues"
          value={leaguesCount.value}
          iconBg="bg-[#1a1c2e]"
          iconColor="text-indigo-300"
        />
        <OverviewCard
          icon={Calendar}
          label="Seasons"
          value={seasonsCount.value}
          iconBg="bg-[#1a2e2a]"
          iconColor="text-emerald-400"
        />
        <OverviewCard
          icon={Shield}
          label="Clubs"
          value={clubsCount.value}
          iconBg="bg-[#2e231a]"
          iconColor="text-orange-400"
        />
        <OverviewCard
          icon={Trophy}
          label="Trophies"
          value={trophiesCount.value}
          iconBg="bg-[#2e1a26]"
          iconColor="text-pink-400"
        />
      </section>

      {/* Master Leagues Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white">Master Leagues</h2>
          <p className="text-sm text-slate-500">Browse and manage your saved careers.</p>
        </div>

        {masterLeagues.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {masterLeagues.map((league) => (
              <LeagueCard key={league.id} league={league} />
            ))}
          </div>
        ) : (
          <div className="bg-[#0d111d] border-[#1a2035] rounded-3xl p-8 text-center">
            <Badge className="bg-[#1a2035] text-slate-400 px-4 py-2 rounded mb-4">
              No leagues yet
            </Badge>
            <p className="text-slate-500">
              Start by creating your first master league using the "New league" button.
            </p>
          </div>
        )}
      </section>

      <footer className="pt-8 pb-4 flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center text-[11px] text-slate-600 border-t border-[#1a2035]">
        <span>Master League Archive</span>
      </footer>
    </main>
  );
}