import { NextResponse } from "next/server";
import { getProduitsForCountry, getCountryMeta, AVAILABLE_COUNTRIES } from "@/lib/produits";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const countryCode = code.toLowerCase();

  // Vérifier que le pays est disponible, sinon fallback France
  const validCode = (AVAILABLE_COUNTRIES as readonly string[]).includes(countryCode)
    ? countryCode
    : "fr";

  const meta = getCountryMeta(validCode);
  const produits = getProduitsForCountry(validCode);

  return NextResponse.json({ meta, produits });
}
