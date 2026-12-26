import { db } from "@/lib/db";
import { club } from "@/schema";
import { eq, desc } from "drizzle-orm";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const clubs = await db.select().from(club).orderBy(desc(club.id));
    return new Response(JSON.stringify({ success: true, data: clubs }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching clubs:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to fetch clubs" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, shield_path, master_league_id } = body;

    if (!name || !master_league_id) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing required fields: name, master_league_id" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const [c] = await db.insert(club).values({
      name,
      shield_path: shield_path || "",
      master_league_id,
    }).returning();

    return new Response(JSON.stringify({ success: true, data: c }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error creating club:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to create club" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}