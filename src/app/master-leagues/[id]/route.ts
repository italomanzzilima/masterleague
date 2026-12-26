import { db } from "@/lib/db";
import { master_league } from "@/schema";
import { eq } from "drizzle-orm";
import type { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    const league = await db.select().from(master_league).where(eq(master_league.id, id));

    if (league.length === 0) {
      return new Response(
        JSON.stringify({ success: false, error: "Master league not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: league[0] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching master league:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to fetch master league" }),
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
    const { title, patch_name, career_status } = body;

    if (!title || !patch_name || !career_status) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing required fields: title, patch_name, career_status" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const [league] = await db
      .update(master_league)
      .set({ title, patch_name, career_status })
      .where(eq(master_league.id, id))
      .returning();

    if (!league) {
      return new Response(
        JSON.stringify({ success: false, error: "Master league not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: league }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error updating master league:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to update master league" }),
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
    const [league] = await db
      .delete(master_league)
      .where(eq(master_league.id, id))
      .returning();

    if (!league) {
      return new Response(
        JSON.stringify({ success: false, error: "Master league not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: league }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error deleting master league:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to delete master league" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}