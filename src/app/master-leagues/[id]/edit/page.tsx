import { db } from "@/lib/db";
import { master_league } from "@/schema";
import { eq } from "drizzle-orm";
import { notFound } from 'next/navigation';
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditLeagueForm } from "./EditLeagueForm";

export const metadata = {
  title: "Edit Master League",
  description: "Edit an existing master league entry",
};

export const instant = false

export default async function EditMasterLeaguePage(
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  const leagueId = parseInt(id);

  const [league] = await db
    .select()
    .from(master_league)
    .where(eq(master_league.id, leagueId));

  if (!league) {
    notFound();
  }

  return (
    <main className="flex-1 p-4 space-y-6 sm:p-6 sm:space-y-8 lg:p-8 max-w-(--breakpoint-2xl) mx-auto w-full">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-white font-medium hover:text-indigo-400 transition-colors">
            Leagues
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-500" />
          <Link href={`/master-leagues/${league.id}`} className="text-white font-medium hover:text-indigo-400 transition-colors">
            {league.title}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-500" />
          <span className="text-slate-400">Edit</span>
        </div>
        <Link href={`/master-leagues/${league.id}`}>
          <Button
            variant="ghost"
            className="px-4 py-2 rounded-lg cursor-pointer text-sm text-indigo-300 border border-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
          >
            ← Back
          </Button>
        </Link>
      </header>

      <section className="space-y-6">
        <EditLeagueForm league={league as any} />
      </section>
    </main>
  );
}
