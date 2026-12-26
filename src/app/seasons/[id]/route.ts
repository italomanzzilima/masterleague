import { db } from "@/lib/db";
import { season } from "@/schema";
import { eq } from "drizzle-orm";
import type { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    const s = await db.select().from(season).where(eq(season.id, id));

    if (s.length === 0) {
      return new Response(
        JSON.stringify({ success: false, error: "Season not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: s[0] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching season:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to fetch season" }),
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
    const { year } = body;

    if (year === undefined) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing required field: year" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const [s] = await db
      .update(season)
      .set({ year })
      .where(eq(season.id, id))
      .returning();

    if (!s) {
      return new Response(
        JSON.stringify({ success: false, error: "Season not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: s }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error updating season:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to update season" }),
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
    const [s] = await db
      .delete(season)
      .where(eq(season.id, id))
      .returning();

    if (!s) {
      return new Response(
        JSON.stringify({ success: false, error: "Season not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: s }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error deleting season:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to delete season" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}