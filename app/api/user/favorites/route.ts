import { NextRequest, NextResponse } from "next/server";
import { getAuthPayload } from "@/lib/auth";
import pool from "@/lib/db";

// ── Middleware auth ────────────────────────────────────────────────────────────
async function requireAuth() {
  const payload = await getAuthPayload();
  if (!payload) return null;
  return payload;
}

// ── GET /api/user/favorites — liste des favoris ───────────────────────────────
export async function GET() {
  const payload = await requireAuth();
  if (!payload) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const result = await pool.query(
    "SELECT produit_slug FROM user_favorites WHERE user_id = $1 ORDER BY added_at DESC",
    [payload.userId]
  );

  return NextResponse.json({ favorites: result.rows.map((r) => r.produit_slug) });
}

// ── POST /api/user/favorites — ajouter un favori ──────────────────────────────
export async function POST(req: NextRequest) {
  const payload = await requireAuth();
  if (!payload) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const { slug } = await req.json();
  if (!slug) {
    return NextResponse.json({ error: "Slug requis." }, { status: 400 });
  }

  await pool.query(
    "INSERT INTO user_favorites (user_id, produit_slug) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [payload.userId, slug]
  );

  return NextResponse.json({ success: true });
}

// ── DELETE /api/user/favorites — retirer un favori ────────────────────────────
export async function DELETE(req: NextRequest) {
  const payload = await requireAuth();
  if (!payload) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const { slug } = await req.json();
  if (!slug) {
    return NextResponse.json({ error: "Slug requis." }, { status: 400 });
  }

  await pool.query(
    "DELETE FROM user_favorites WHERE user_id = $1 AND produit_slug = $2",
    [payload.userId, slug]
  );

  return NextResponse.json({ success: true });
}
