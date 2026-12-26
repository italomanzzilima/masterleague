import { db } from "@/lib/db";
import { master_league } from "@/schema";
import { eq, desc } from "drizzle-orm";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const leagues = await db.select().from(master_league).orderBy(desc(master_league.id));
    return new Response(JSON.stringify({ success: true, data: leagues }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching master leagues:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to fetch master leagues" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, patch_name, career_status } = body;

    if (!title || !patch_name || !career_status) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing required fields: title, patch_name, career_status" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const [league] = await db.insert(master_league).values({
      title,
      patch_name,
      career_status,
    }).returning();

    return new Response(JSON.stringify({ success: true, data: league }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error creating master league:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to create master league" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}