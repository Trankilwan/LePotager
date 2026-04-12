-- ============================================================
-- LePotager — Migration initiale : Gestion des utilisateurs
-- À exécuter une seule fois sur votre base PostgreSQL
-- ============================================================

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
  id          SERIAL PRIMARY KEY,
  username    VARCHAR(50)  UNIQUE NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,  -- bcrypt hash, jamais en clair
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Produits favoris par utilisateur
CREATE TABLE IF NOT EXISTS user_favorites (
  id           SERIAL PRIMARY KEY,
  user_id      INTEGER REFERENCES users(id) ON DELETE CASCADE,
  produit_slug VARCHAR(100) NOT NULL,
  added_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, produit_slug)
);

-- Produits masqués par utilisateur (suppression logique, réversible)
CREATE TABLE IF NOT EXISTS user_hidden (
  id           SERIAL PRIMARY KEY,
  user_id      INTEGER REFERENCES users(id) ON DELETE CASCADE,
  produit_slug VARCHAR(100) NOT NULL,
  hidden_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, produit_slug)
);

-- Index pour les performances
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON user_favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_hidden_user_id ON user_hidden(user_id);
