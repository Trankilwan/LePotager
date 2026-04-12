import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";
import { comparePassword, signToken, setAuthCookie, validateEmail } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    // ── Validation basique ────────────────────────────────────
    if (!email || !password) {
      return NextResponse.json({ error: "Email et mot de passe requis." }, { status: 400 });
    }

    if (!validateEmail(email)) {
      return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
    }

    // ── Chercher l'utilisateur ────────────────────────────────
    const result = await pool.query(
      "SELECT id, username, email, password FROM users WHERE email = $1",
      [email.toLowerCase()]
    );

    if (result.rows.length === 0) {
      // Message volontairement vague pour éviter l'énumération des emails
      return NextResponse.json(
        { error: "Email ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    const user = result.rows[0];

    // ── Vérifier le mot de passe ──────────────────────────────
    const valid = await comparePassword(password, user.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Email ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    // ── Émettre le cookie JWT ─────────────────────────────────
    const token = signToken({ userId: user.id, username: user.username, email: user.email });
    await setAuthCookie(token);

    return NextResponse.json({
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (err) {
    console.error("[Login] Erreur:", err);
    return NextResponse.json({ error: "Erreur serveur. Veuillez réessayer." }, { status: 500 });
  }
}
