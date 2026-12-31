import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CreateLeagueForm } from "./CreateLeagueForm";

export const metadata = {
  title: "Create Master League",
  description: "Create a new master league entry",
};

export default function CreateMasterLeaguePage() {
  return (
    <main className="flex-1 p-4 space-y-6 sm:p-6 sm:space-y-8 lg:p-8 max-w-(--breakpoint-2xl) mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-white font-medium hover:text-indigo-400 transition-colors">
            Leagues
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-500" />
          <span className="text-slate-400">Create Master League</span>
        </div>
        <Link href="/">
          <Button
            variant="ghost"
            className="px-4 py-2 rounded-lg cursor-pointer text-sm text-indigo-300 border border-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
          >
            ← Leagues List
          </Button>
        </Link>
      </header>

      {/* Form Section */}
      <section className="space-y-6">
        <CreateLeagueForm />
      </section>
    </main>
  );
}