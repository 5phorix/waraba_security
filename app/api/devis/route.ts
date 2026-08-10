import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const MIN_FORM_COMPLETION_MS = 2000;

function sanitize(value: unknown, maxLength: number): string {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const name = sanitize(body.name, 120);
    const company = sanitize(body.company, 120);
    const phone = sanitize(body.phone, 30);
    const email = sanitize(body.email, 160).toLowerCase();
    const service = sanitize(body.service, 120);
    const location = sanitize(body.location, 120);
    const message = sanitize(body.message, 3000);
    const startedAt = Number(body.startedAt || 0);

    if (!name || name.length < 2) {
      return NextResponse.json({ success: false, error: "Nom invalide." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ success: false, error: "Email invalide." }, { status: 400 });
    }

    if (!message || message.length < 20) {
      return NextResponse.json(
        {
          success: false,
          error: "Le message doit contenir au moins 20 caracteres.",
        },
        { status: 400 }
      );
    }

    const elapsed = Date.now() - startedAt;
    if (!Number.isFinite(elapsed) || elapsed < MIN_FORM_COMPLETION_MS) {
      return NextResponse.json(
        {
          success: false,
          error: "Soumission trop rapide. Merci de reessayer.",
        },
        { status: 400 }
      );
    }

    console.log("[WARABA] Nouvelle demande de devis", {
      name,
      company,
      phone,
      email,
      service,
      location,
      message,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[WARABA] Erreur API devis", error);
    return NextResponse.json(
      {
        success: false,
        error: "Erreur serveur. Merci de reessayer.",
      },
      { status: 500 }
    );
  }
}
