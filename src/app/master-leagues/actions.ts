"use server";

import { db } from "@/lib/db";
import { master_league } from "@/schema";
import { revalidatePath } from "next/cache";

export async function createMasterLeague(formData: {
  title: string;
  patch_name?: string;
  career_status: "ongoing" | "in progress" | "abandoned" | "finished";
}) {
  try {
    const [league] = await db.insert(master_league).values({
      title: formData.title,
      patch_name: formData.patch_name || "",
      career_status: formData.career_status,
    }).returning();

    revalidatePath("/dashboard");
    revalidatePath("/");

    return { success: true, data: league };
  } catch (error) {
    console.error("Error creating master league:", error);
    return { success: false, error: "Failed to create master league" };
  }
}