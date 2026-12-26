"use client";

import { useState } from "react";
import { Plus, Check, X, Loader2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createMasterLeague } from "../actions";
import { useRouter } from "next/navigation";

export function CreateLeagueForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    patch_name: "",
    career_status: "ongoing" as "ongoing" | "in progress" | "abandoned" | "finished",
  });

  const [status, setStatus] = useState("idle" as "idle" | "submitting" | "success" | "error");
  const [error, setError] = useState("" as string);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const result = await createMasterLeague({
      title: formData.title,
      patch_name: formData.patch_name || undefined,
      career_status: formData.career_status,
    });

    if (result.success) {
      setStatus("success");
    } else {
      setStatus("error");
      setError(result.error || "Failed to create master league");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-[#0d111d] border-[#1a2035] rounded-2xl p-8 sm:p-12 max-w-md mx-auto text-center">
        <Check className="w-16 h-16 mx-auto text-indigo-400 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Master League Created</h2>
        <p className="text-slate-400 mb-6">
          Your master league has been successfully created.
        </p>
        <div className="flex flex-col gap-3">
          <Button
            onClick={() => router.push("/")}
            className="px-6 py-3 rounded-lg text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
          >
            Go to Home
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setStatus("idle");
              setFormData({
                title: "",
                patch_name: "",
                career_status: "ongoing",
              });
            }}
            className="text-slate-400 hover:text-white"
          >
            Create Another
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
            <X className="w-4 h-4 text-rose-400" />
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
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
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
            onChange={(e) =>
              setFormData({ ...formData, patch_name: e.target.value })
            }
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
            {["ongoing", "in progress", "abandoned", "finished"].map((key) => {
              const labels: Record<string, string> = {
                ongoing: "Ongoing",
                "in progress": "In Progress",
                abandoned: "Abandoned",
                finished: "Finished",
              };
              const isSelected = formData.career_status === key;
              const baseClass = "flex items-center gap-2 rounded-lg px-3 py-2 text-sm cursor-pointer transition-all border";
              const statusClass = isSelected
                ? "bg-indigo-600/20 text-indigo-300 border-indigo-500"
                : "text-slate-400 border-[#2a3454] hover:bg-[#1c2440]";
              const fullClassName = `${baseClass} ${statusClass}`;
              return (
                <label
                  key={key}
                  className={fullClassName}
                >
                  <input
                    type="radio"
                    name="career_status"
                    value={key}
                    checked={formData.career_status === key}
                    onChange={() =>
                      setFormData({ ...formData, career_status: key as any })
                    }
                    className="hidden"
                  />
                  <span>{labels[key]}</span>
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
            <Plus className="mr-2 w-4 h-4" />
          )}
          Create Master League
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