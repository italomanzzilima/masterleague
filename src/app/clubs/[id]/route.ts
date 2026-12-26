import { db } from "@/lib/db";
import { club } from "@/schema";
import { eq } from "drizzle-orm";
import type { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    const c = await db.select().from(club).where(eq(club.id, id));

    if (c.length === 0) {
      return new Response(
        JSON.stringify({ success: false, error: "Club not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: c[0] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching club:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to fetch club" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    const body = await request.json();
    const { name, shield_path, master_league_id } = body;

    if (!name) {
      return new Response(
        JSON.stringify({ success: false, error: "Name is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const [c] = await db
      .update(club)
      .set({ name, shield_path, master_league_id })
      .where(eq(club.id, id))
      .returning();

    if (!c) {
      return new Response(
        JSON.stringify({ success: false, error: "Club not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: c }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error updating club:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to update club" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    const [c] = await db
      .delete(club)
      .where(eq(club.id, id))
      .returning();

    if (!c) {
      return new Response(
        JSON.stringify({ success: false, error: "Club not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: c }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error deleting club:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to delete club" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}