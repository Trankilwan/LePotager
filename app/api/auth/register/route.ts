import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";
import {
  hashPassword,
  signToken,
  setAuthCookie,
  validateEmail,
  validatePassword,
  validateUsername,
} from "@/lib/auth";
import { sendWelcomeEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, email, password } = body;

    // ── Validation ────────────────────────────────────────────
    const usernameError = validateUsername(username ?? "");
    if (usernameError) {
      return NextResponse.json({ error: usernameError }, { status: 400 });
    }

    if (!validateEmail(email ?? "")) {
      return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
    }

    const passwordError = validatePassword(password ?? "");
    if (passwordError) {
      return NextResponse.json({ error: passwordError }, { status: 400 });
    }

    // ── Vérifier l'unicité ────────────────────────────────────
    const existing = await pool.query(
      "SELECT id FROM users WHERE email = $1 OR username = $2",
      [email.toLowerCase(), username.trim()]
    );
    if (existing.rows.length > 0) {
      const row = existing.rows[0];
      // On re-vérifie pour donner un message précis
      const emailExists = await pool.query("SELECT id FROM users WHERE email = $1", [email.toLowerCase()]);
      if (emailExists.rows.length > 0) {
        return NextResponse.json({ error: "Cet email est déjà utilisé." }, { status: 409 });
      }
      return NextResponse.json({ error: "Ce nom d'utilisateur est déjà pris." }, { status: 409 });
    }

    // ── Insérer l'utilisateur ─────────────────────────────────
    const hashedPassword = await hashPassword(password);
    const result = await pool.query(
      `INSERT INTO users (username, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, created_at`,
      [username.trim(), email.toLowerCase(), hashedPassword]
    );
    const user = result.rows[0];

    // ── Émettre le cookie JWT ─────────────────────────────────
    const token = signToken({ userId: user.id, username: user.username, email: user.email });
    await setAuthCookie(token);

    // ── Envoyer l'email de bienvenue (non bloquant) ───────────
    sendWelcomeEmail(user.email, user.username).catch((err) => {
      console.error("[Email] Erreur envoi bienvenue:", err);
    });

    return NextResponse.json(
      { user: { id: user.id, username: user.username, email: user.email } },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Register] Erreur:", err);
    return NextResponse.json({ error: "Erreur serveur. Veuillez réessayer." }, { status: 500 });
  }
}
