import { db } from "@/lib/db";
import { trophy } from "@/schema";
import { eq } from "drizzle-orm";
import type { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    const t = await db.select().from(trophy).where(eq(trophy.id, id));

    if (t.length === 0) {
      return new Response(
        JSON.stringify({ success: false, error: "Trophy not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: t[0] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching trophy:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to fetch trophy" }),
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
    const { name, year, image_path } = body;

    const [t] = await db
      .update(trophy)
      .set({ name, year, image_path })
      .where(eq(trophy.id, id))
      .returning();

    if (!t) {
      return new Response(
        JSON.stringify({ success: false, error: "Trophy not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: t }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error updating trophy:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to update trophy" }),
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
    const [t] = await db
      .delete(trophy)
      .where(eq(trophy.id, id))
      .returning();

    if (!t) {
      return new Response(
        JSON.stringify({ success: false, error: "Trophy not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ success: true, data: t }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error deleting trophy:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to delete trophy" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}