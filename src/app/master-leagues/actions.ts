"use server";

import { db } from "@/lib/db";
import { master_league } from "@/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function updateMasterLeague(
  id: number,
  formData: {
    title: string;
    patch_name?: string;
    career_status: "ongoing" | "in progress" | "abandoned" | "finished";
  }
) {
  try {
    const [league] = await db
      .update(master_league)
      .set({
        title: formData.title,
        patch_name: formData.patch_name || "",
        career_status: formData.career_status,
      })
      .where(eq(master_league.id, id))
      .returning();

    revalidatePath("/dashboard");
    revalidatePath("/");
    revalidatePath(`/master-leagues/${id}`);

    return { success: true, data: league };
  } catch (error) {
    console.error("Error updating master league:", error);
    return { success: false, error: "Failed to update master league" };
  }
}

export async function deleteMasterLeague(id: number) {
  try {
    await db.delete(master_league).where(eq(master_league.id, id));

    revalidatePath("/dashboard");
    revalidatePath("/");
    revalidatePath(`/master-leagues/${id}`);

    return { success: true };
  } catch (error) {
    console.error("Error deleting master league:", error);
    return { success: false, error: "Failed to delete master league" };
  }
}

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