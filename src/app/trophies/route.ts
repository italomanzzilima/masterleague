import { db } from "@/lib/db";
import { trophy } from "@/schema";
import { eq, desc } from "drizzle-orm";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const trophies = await db.select().from(trophy).orderBy(desc(trophy.id));
    return new Response(JSON.stringify({ success: true, data: trophies }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching trophies:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to fetch trophies" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, year, image_path, master_league_id } = body;

    if (!name || !master_league_id) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing required fields: name, master_league_id" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const [t] = await db.insert(trophy).values({
      name,
      year,
      image_path: image_path || "",
      master_league_id,
    }).returning();

    return new Response(JSON.stringify({ success: true, data: t }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error creating trophy:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to create trophy" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}