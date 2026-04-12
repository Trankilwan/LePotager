import { NextRequest, NextResponse } from "next/server";
import { getAuthPayload } from "@/lib/auth";
import pool from "@/lib/db";

// ── GET /api/user/hidden — liste des produits masqués ────────────────────────
export async function GET() {
  const payload = await getAuthPayload();
  if (!payload) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const result = await pool.query(
    "SELECT produit_slug FROM user_hidden WHERE user_id = $1 ORDER BY hidden_at DESC",
    [payload.userId]
  );

  return NextResponse.json({ hidden: result.rows.map((r) => r.produit_slug) });
}

// ── POST /api/user/hidden — masquer un produit ───────────────────────────────
export async function POST(req: NextRequest) {
  const payload = await getAuthPayload();
  if (!payload) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const { slug } = await req.json();
  if (!slug) {
    return NextResponse.json({ error: "Slug requis." }, { status: 400 });
  }

  await pool.query(
    "INSERT INTO user_hidden (user_id, produit_slug) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [payload.userId, slug]
  );

  return NextResponse.json({ success: true });
}

// ── DELETE /api/user/hidden — remettre un produit visible ────────────────────
export async function DELETE(req: NextRequest) {
  const payload = await getAuthPayload();
  if (!payload) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const { slug } = await req.json();
  if (!slug) {
    return NextResponse.json({ error: "Slug requis." }, { status: 400 });
  }

  await pool.query(
    "DELETE FROM user_hidden WHERE user_id = $1 AND produit_slug = $2",
    [payload.userId, slug]
  );

  return NextResponse.json({ success: true });
}
