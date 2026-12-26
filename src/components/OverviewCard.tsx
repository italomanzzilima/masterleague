import { Card, CardContent } from "@/components/ui/card";

export function OverviewCard({ icon: Icon, label, value, iconBg, iconColor }: any) {
  return (
    <Card className="bg-[#0d111d] border-[#1a2035] rounded-2xl overflow-hidden hover:border-[#2a3454] transition-colors">
      <CardContent className="p-4 flex items-center gap-4 sm:p-5">
        <div className={`w-12 h-12 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center`}>
          <Icon className="w-6 h-6" />
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}