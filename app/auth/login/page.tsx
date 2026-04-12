"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Leaf, Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useUser } from "@/lib/UserContext";

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser } = useUser();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Une erreur est survenue.");
        return;
      }

      await refreshUser();
      router.push("/");
    } catch {
      setError("Impossible de contacter le serveur. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 mb-8 group">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
          <Leaf size={20} className="text-white" />
        </div>
        <div>
          <p className="font-bold text-white text-base leading-tight">LePotager</p>
          <p className="text-stone-500 text-xs">Cuisiner au fil des saisons</p>
        </div>
      </Link>

      {/* Carte */}
      <div className="w-full max-w-sm bg-stone-900 rounded-2xl border border-stone-700/50 shadow-2xl p-6">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-white mb-1">Se connecter</h1>
          <p className="text-stone-400 text-sm">
            Bon retour ! Retrouvez vos favoris et vos préférences.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label htmlFor="login-email" className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1.5 block">
              Adresse email
            </label>
            <div className="relative">
              <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jean@example.com"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition"
              />
            </div>
          </div>

          {/* Mot de passe */}
          <div>
            <label htmlFor="login-password" className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1.5 block">
              Mot de passe
            </label>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="Votre mot de passe"
                className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-9 pr-10 py-2.5 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 transition"
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Erreur */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            id="btn-login"
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl transition-all duration-150 text-sm"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p className="text-center text-stone-500 text-xs mt-5">
          Pas encore de compte ?{" "}
          <Link href="/auth/register" className="text-green-400 hover:text-green-300 font-medium transition-colors">
            S&apos;inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}
