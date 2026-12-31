import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Trophy,
  Calendar,
  Shield,
  ArrowRight,
  Circle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function LeagueCard({ league }: any) {
  const statusColors: any = {
    "ongoing": "bg-emerald-500/20 text-emerald-300",
    "in progress": "bg-indigo-500/20 text-indigo-300",
    "abandoned": "bg-rose-500/20 text-rose-300",
    "finished": "bg-slate-500/20 text-slate-300"
  };

  return (
    <Card className="bg-[#0d111d] border-[#1a2035] rounded-3xl overflow-hidden hover:border-[#2a3454] transition-all group">
      <CardContent className="p-5 space-y-5 sm:p-6 sm:space-y-6">
        <Badge className={`${statusColors[league.career_status?.toLowerCase()] || "bg-slate-500/20 text-slate-300"} border-none px-2.5 py-0.5 text-[10px] font-bold flex items-center gap-1.5 w-fit`}>
          <Circle className="w-1 h-1 fill-current" />
          {league.career_status}
        </Badge>

        <div>
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">{league.title}</h3>
          <p className="text-sm text-slate-500">Patch • {league.patch_name}</p>
        </div>

        <div className="flex items-center gap-4 pt-2">
           <div className="flex -space-x-2">
              {[1, 2].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0d111d] bg-[#1a2035] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-slate-400" />
                </div>
              ))}
           </div>
           <span className="text-xs font-medium text-slate-400">2 clubs</span>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium text-slate-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-500" />
            {league.seasons?.length || 0} seasons
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-slate-500" />
            {league.trophies?.length || 0} trophies
          </div>
        </div>
        
        <Link href={`/master-leagues/${league.id}`}>
          <Button variant="ghost" className="w-full cursor-pointer bg-[#141a2e] border border-[#1e2640] hover:bg-indigo-600 hover:text-white text-slate-300 rounded-xl h-11 transition-all group-hover:border-indigo-500/50">
            <span className="flex-1 text-left">View career</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}