"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { updateMasterLeague } from "../../actions";

type MasterLeague = {
  id: number;
  title: string;
  patch_name: string;
  career_status: "ongoing" | "in progress" | "abandoned" | "finished";
};

const STATUSES = ["ongoing", "in progress", "abandoned", "finished"] as const;

const STATUS_LABELS: Record<string, string> = {
  ongoing: "Ongoing",
  "in progress": "In Progress",
  abandoned: "Abandoned",
  finished: "Finished",
};

export function EditLeagueForm({ league }: { league: MasterLeague }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: league.title,
    patch_name: league.patch_name,
    career_status: league.career_status,
  });

  const [status, setStatus] = useState("idle" as "idle" | "submitting" | "success" | "error");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const result = await updateMasterLeague(league.id, {
      title: formData.title,
      patch_name: formData.patch_name || undefined,
      career_status: formData.career_status,
    });

    if (result.success) {
      setStatus("success");
    } else {
      setStatus("error");
      setError(result.error || "Failed to update master league");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-8 sm:p-12 max-w-md mx-auto text-center">
        <Check className="w-16 h-16 mx-auto text-indigo-400 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Master League Updated</h2>
        <p className="text-slate-400 mb-6">
          Your changes have been saved successfully.
        </p>
        <div className="flex flex-col gap-3">
          <Button
            onClick={() => {
              router.push(`/master-leagues/${league.id}`)
              setStatus("idle")
            }}
            className="px-6 py-3 rounded-lg text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
          >
            View Master League
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setStatus("idle");
              router.push("/");
            }}
            className="text-slate-400 hover:text-white"
          >
            Go to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-6 sm:p-8 max-w-md mx-auto border">
      <div className="space-y-4">
        {error && (
          <div className="bg-[#2e1a26] border-[#3a2630] rounded-xl p-4 mb-4 flex items-center gap-2">
            <Loader2 className="w-4 h-4 text-rose-400" />
            <span className="text-rose-300 text-sm">{error}</span>
          </div>
        )}

        {/* Title Field */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Campeonato Brasileiro 2027"
            required
            className="w-full bg-[#1a1c2e] border border-[#2a3454] rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Patch Name Field */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Patch Name (optional)
          </label>
          <input
            type="text"
            value={formData.patch_name}
            onChange={(e) => setFormData({ ...formData, patch_name: e.target.value })}
            placeholder="e.g. Brazil Patch 2027"
            className="w-full bg-[#1a1c2e] border border-[#2a3454] rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Career Status Field */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Career Status *
          </label>
          <div className="grid grid-cols-2 gap-2">
            {STATUSES.map((key) => {
              const isSelected = formData.career_status === key;
              const baseClass = "flex items-center gap-2 rounded-lg px-3 py-2 text-sm cursor-pointer transition-all border";
              const statusClass = isSelected
                ? "bg-indigo-600/20 text-indigo-300 border-indigo-500"
                : "text-slate-400 border-[#2a3454] hover:bg-[#1c2440]";
              return (
                <label key={key} className={`${baseClass} ${statusClass}`}>
                  <input
                    type="radio"
                    name="career_status"
                    value={key}
                    checked={formData.career_status === key}
                    onChange={() => setFormData({ ...formData, career_status: key })}
                    className="hidden"
                  />
                  <span>{STATUS_LABELS[key]}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-6">
        <Button
          type="submit"
          disabled={status === "submitting"}
          className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg px-4 py-3 transition-colors"
        >
          {status === "submitting" ? (
            <Loader2 className="mr-2 w-4 h-4 animate-spin" />
          ) : (
            <Check className="mr-2 w-4 h-4" />
          )}
          Save Changes
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="px-4 py-2 rounded-lg text-sm text-slate-300 border border-slate-600 hover:bg-slate-700 transition-colors"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
