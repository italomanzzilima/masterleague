import { db } from "@/lib/db";
import { season } from "@/schema";
import { eq, desc } from "drizzle-orm";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const seasons = await db.select().from(season).orderBy(desc(season.id));
    return new Response(JSON.stringify({ success: true, data: seasons }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching seasons:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to fetch seasons" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { year, master_league_id } = body;

    if (!master_league_id) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing required field: master_league_id" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const [s] = await db.insert(season).values({
      year,
      master_league_id,
    }).returning();

    return new Response(JSON.stringify({ success: true, data: s }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error creating season:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to create season" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}