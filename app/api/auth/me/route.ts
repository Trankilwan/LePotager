import { NextResponse } from "next/server";
import { getAuthPayload } from "@/lib/auth";
import pool from "@/lib/db";

export async function GET() {
  try {
    const payload = await getAuthPayload();
    if (!payload) {
      return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
    }

    // On re-lit la BDD pour s'assurer que l'utilisateur existe toujours
    const result = await pool.query(
      "SELECT id, username, email FROM users WHERE id = $1",
      [payload.userId]
    );

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Utilisateur introuvable." }, { status: 401 });
    }

    return NextResponse.json({ user: result.rows[0] });
  } catch (err) {
    console.error("[Me] Erreur:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
