"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { deleteMasterLeague } from "../actions";

export function DeleteLeagueButton({ id }: { id: number }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    const result = await deleteMasterLeague(id);
    if (result.success) {
      router.push("/");
    } else {
      setLoading(false);
      setConfirming(false);
    }
  };

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-400">Are you sure?</span>
        <Button
          onClick={handleDelete}
          disabled={loading}
          variant="ghost"
          className="px-3 py-2 rounded-lg text-sm text-rose-300 border border-rose-500 hover:bg-rose-600 hover:text-white transition-colors"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Yes, delete"}
        </Button>
        <Button
          onClick={() => setConfirming(false)}
          disabled={loading}
          variant="ghost"
          className="px-3 py-2 rounded-lg text-sm text-slate-300 border border-slate-600 hover:bg-slate-700 transition-colors"
        >
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <Button
      onClick={() => setConfirming(true)}
      variant="ghost"
      className="px-4 py-2 rounded-lg cursor-pointer text-sm text-rose-300 border border-rose-500 hover:bg-rose-600 hover:text-white transition-colors"
    >
      <Trash2 className="w-4 h-4 mr-2" />
      Delete
    </Button>
  );
}
