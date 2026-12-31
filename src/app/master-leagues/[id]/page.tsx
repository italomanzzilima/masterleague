import { db } from "@/lib/db";
import { master_league, season, club, trophy } from "@/schema";
import { eq, desc } from "drizzle-orm";
import { notFound } from 'next/navigation';
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DeleteLeagueButton } from "./DeleteLeagueButton";
import { Calendar, Shield, Trophy, ChevronRight, Plus } from "lucide-react";

export const metadata = {
  title: "Master League Detail",
  description: "View details of a master league including seasons, clubs, and trophies",
};
export const instant = false
export default async function MasterLeagueDetail(
  { params }: { params: { id: string } }
) {
  const { id } = await params;

  const leagueId = parseInt(id);

  // Fetch the master league
  const [league] = await db
    .select()
    .from(master_league)
    .where(eq(master_league.id, leagueId));

  if (!league) {
    notFound(); // Will trigger 404
  }

  // Fetch related data in parallel
  const [seasons, clubs, trophies] = await Promise.all([
    db.select().from(season).where(eq(season.master_league_id, leagueId)).orderBy(desc(season.year)),
    db.select().from(club).where(eq(club.master_league_id, leagueId)),
    db.select().from(trophy).where(eq(trophy.master_league_id, leagueId)).orderBy(desc(trophy.year)),
  ]);

  return (
    <main className="flex-1 p-4 space-y-6 sm:p-6 sm:space-y-8 lg:p-8 max-w-(--breakpoint-2xl) mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white font-medium">Master League</span>
          <ChevronRight className="w-4 h-4 text-slate-500" />
          <span className="text-slate-400">{league.title}</span>
        </div>
       <div className="flex items-center gap-2">
          <Link href={`/master-leagues/${league.id}/edit`}>
            <Button
              variant="ghost"
              className="px-4 py-2 rounded-lg cursor-pointer text-sm text-indigo-300 border border-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
            >
              Edit
            </Button>
          </Link>
          <DeleteLeagueButton id={league.id} />
          <Link href="/">
            <Button
              variant="ghost"
              className="px-4 py-2 rounded-lg cursor-pointer text-sm text-indigo-300 border border-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
            >
              ← Leagues List
            </Button>
          </Link>
        </div>
      </header>

      {/* League Info Card */}
      <section className="space-y-4">
        <div className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-6 sm:p-8">
          <Card className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-6 sm:p-8">
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#1a2035] text-indigo-300 border-none px-3 py-1 text-[10px] font-bold tracking-wider uppercase">
                  {league.career_status}
                </Badge>

                <h1 className="text-2xl sm:text-3xl font-bold text-white">{league.title}</h1>
              </div>

              <p className="text-slate-400 text-sm">
                {league.patch_name || "No patch specified"}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <div className="bg-[#1a1c2e] text-indigo-300 px-3 py-1 rounded text-xs font-bold tracking-wider uppercase mb-3">
            Seasons
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{seasons.length}</h3>
          <p className="text-slate-500 text-xs">Total seasons</p>
        </div>
        <div>
          <div className="bg-[#2e231a] text-orange-400 px-3 py-1 rounded text-xs font-bold tracking-wider uppercase mb-3">
            Clubs
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{clubs.length}</h3>
          <p className="text-slate-500 text-xs">Total clubs</p>
        </div>
        <div>
          <div className="bg-[#2e1a26] text-pink-400 px-3 py-1 rounded text-xs font-bold tracking-wider uppercase mb-3">
            Trophies
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{trophies.length}</h3>
          <p className="text-slate-500 text-xs">Total trophies</p>
        </div>
        {/* Master Leagues stats would go here */}
      </section>

      {/* Seasons Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Seasons</h2>
          <Button
            variant="ghost"
            className="px-4 py-2 rounded-lg text-sm text-indigo-300 border border-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add season
          </Button>
        </div>

        {seasons.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {seasons.map((s) => (
              <div
                key={s.id}
                className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-4 hover:border-[#2a3454] transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  <span className="text-sm text-slate-300">{s.year}</span>
                </div>
                <p className="text-sm text-slate-400">{s.year}</p>
                <Button
                  variant="ghost"
                  className="w-full mt-2 bg-[#141a2e] border border-[#1e2640] hover:bg-indigo-600 hover:text-white text-slate-300 rounded-xl h-10 text-xs transition-all"
                >
                  View details
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-8 text-center">
            <Badge className="bg-[#1a2035] text-slate-400 px-4 py-2 rounded mb-4">
              No seasons yet
            </Badge>
            <p className="text-slate-500">
              Start by adding your first season using the button above.
            </p>
          </div>
        )}
      </section>

      {/* Clubs Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Clubs</h2>
          <Button
            variant="ghost"
            className="px-4 py-2 rounded-lg text-sm text-indigo-300 border border-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add club
          </Button>
        </div>

        {clubs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((c) => (
              <div
                key={c.id}
                className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-4 hover:border-[#2a3454] transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-8 h-8 rounded-full bg-[#1a2035]" />
                  <div>
                    <h3 className="text-sm font-medium text-white">{c.name}</h3>
                    <p className="text-xs text-slate-400">{c.shield_path || "No shield"}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  className="w-full mt-2 bg-[#141a2e] border border-[#1e2640] hover:bg-indigo-600 hover:text-white text-slate-300 rounded-xl h-10 text-xs transition-all"
                >
                  View details
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-8 text-center">
            <Badge className="bg-[#1a2035] text-slate-400 px-4 py-2 rounded mb-4">
              No clubs yet
            </Badge>
            <p className="text-slate-500">
              Start by adding your first club using the button above.
            </p>
          </div>
        )}
      </section>

      {/* Trophies Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Trophies</h2>
          <Button
            variant="ghost"
            className="px-4 py-2 rounded-lg text-sm text-indigo-300 border border-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add trophy
          </Button>
        </div>

        {trophies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trophies.map((t) => (
              <div key={t.id} className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-4 hover:border-[#2a3454] transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <Trophy className="w-8 h-8 text-pink-400" />
                  <div>
                    <h3 className="text-sm font-medium text-white">{t.name}</h3>
                    <p className="text-xs text-slate-400">{t.year}</p>
                  </div>
                </div>
                {t.image_path && (
                  <img
                    src={t.image_path}
                    alt={t.name}
                    className="w-full h-40 object-cover rounded-md mt-2"
                  />
                )}
                <Button
                  variant="ghost"
                  className="w-full mt-2 bg-[#141a2e] border border-[#1e2640] hover:bg-indigo-600 hover:text-white text-slate-300 rounded-xl h-10 text-xs transition-all"
                >
                  View details
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-8 text-center">
            <Badge className="bg-[#1a2035] text-slate-400 px-4 py-2 rounded mb-4">
              No trophies yet
            </Badge>
            <p className="text-slate-500">
              Start by adding your first trophy using the button above.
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