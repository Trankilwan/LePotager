import nodemailer from "nodemailer";

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false, // true pour le port 465, false pour 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// ─── Email de bienvenue ────────────────────────────────────────

export async function sendWelcomeEmail(
  to: string,
  username: string
): Promise<void> {
  const transporter = createTransporter();

  const htmlContent = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bienvenue sur LePotager</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #f5f5f4; margin: 0; padding: 0; }
    .container { max-width: 580px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #166534, #15803d); padding: 40px 32px; text-align: center; }
    .header h1 { color: white; font-size: 28px; margin: 0; font-weight: 700; }
    .header p { color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 15px; }
    .logo { font-size: 48px; margin-bottom: 12px; }
    .body { padding: 32px; }
    .greeting { font-size: 18px; font-weight: 600; color: #1c1917; margin-bottom: 8px; }
    .text { color: #57534e; font-size: 15px; line-height: 1.7; }
    .section { background: #f5f5f4; border-radius: 12px; padding: 20px 24px; margin: 24px 0; }
    .section h3 { color: #166534; font-size: 14px; font-weight: 700; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em; }
    .feature { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 10px; }
    .feature span { font-size: 20px; line-height: 1; flex-shrink: 0; }
    .feature p { margin: 0; color: #44403c; font-size: 14px; line-height: 1.5; }
    .cta { text-align: center; margin: 32px 0; }
    .btn { display: inline-block; background: linear-gradient(135deg, #166534, #15803d); color: white; text-decoration: none; padding: 14px 32px; border-radius: 50px; font-weight: 600; font-size: 15px; }
    .footer { text-align: center; padding: 24px 32px; border-top: 1px solid #e7e5e4; color: #a8a29e; font-size: 13px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">🌿</div>
      <h1>Bienvenue sur LePotager !</h1>
      <p>Mangez local, mangez de saison</p>
    </div>

    <div class="body">
      <p class="greeting">Bonjour ${username} 👋</p>
      <p class="text">
        Votre compte a été créé avec succès. LePotager est votre compagnon pour découvrir
        quels légumes, fruits et champignons sont de saison près de chez vous, mois après mois.
      </p>

      <div class="section">
        <h3>Comment utiliser LePotager</h3>
        <div class="feature">
          <span>🌍</span>
          <p><strong>Page d'accueil</strong> — Découvrez les produits de saison du mois en cours, classés par légumes, fruits et champignons.</p>
        </div>
        <div class="feature">
          <span>🗓️</span>
          <p><strong>Calendrier</strong> — Consultez le calendrier annuel pour planifier vos achats et menus à l'avance.</p>
        </div>
        <div class="feature">
          <span>❤️</span>
          <p><strong>Favoris</strong> — Ajoutez vos produits préférés en favoris pour les retrouver rapidement depuis votre profil.</p>
        </div>
        <div class="feature">
          <span>🙈</span>
          <p><strong>Masquer des produits</strong> — Vous n'aimez pas les choux de Bruxelles ? Masquez-les ! Vous pouvez les remettre à tout moment.</p>
        </div>
        <div class="feature">
          <span>🔍</span>
          <p><strong>Recherche</strong> — Utilisez la barre de recherche (ou le raccourci ⌘K) pour trouver n'importe quel produit instantanément.</p>
        </div>
      </div>

      <div class="cta">
        <a href="${APP_URL}" class="btn">🥦 Découvrir LePotager</a>
      </div>

      <p class="text" style="text-align:center; font-size:13px; color:#a8a29e;">
        Bon appétit et bonne saison ! 🌱
      </p>
    </div>

    <div class="footer">
      <p>LePotager — Cuisiner au fil des saisons</p>
      <p>Vous recevez cet email car vous venez de créer un compte sur <a href="${APP_URL}" style="color:#166534;">LePotager</a>.</p>
    </div>
  </div>
</body>
</html>
`;

  const textContent = `
Bonjour ${username} !

Bienvenue sur LePotager 🌿

Votre compte a été créé avec succès.

COMMENT UTILISER LEPOTAGER :
• Page d'accueil — Découvrez les produits de saison du mois
• Calendrier — Planifiez vos achats à l'avance
• Favoris — Sauvegardez vos produits préférés
• Masquer — Cachez les produits que vous n'aimez pas
• Recherche — Trouvez n'importe quel produit avec ⌘K

Rendez-vous sur ${APP_URL}

Bon appétit !
L'équipe LePotager
`;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || `"LePotager 🌿" <${process.env.SMTP_USER}>`,
    to,
    subject: "🌿 Bienvenue sur LePotager !",
    text: textContent,
    html: htmlContent,
  });
}
