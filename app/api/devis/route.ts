import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const services = ["Gardiennage", "Surveillance", "Gardiennage et surveillance"];
const MAX_BODY_BYTES = 16_384;

function field(value: unknown, limit: number): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, limit) : "";
}

async function readBody(request: NextRequest): Promise<string> {
  if (!request.body) throw new Error("Missing body");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new Error("Body too large");
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export async function POST(request: NextRequest) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL;
  if (!supabaseUrl || !supabaseKey || !resendKey || !sender) {
    console.error("[devis] Configuration Supabase ou Resend manquante.");
    return NextResponse.json({ success: false, error: "Le formulaire est temporairement indisponible. Écrivez-nous à contact@warabasecurity.fr." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(await readBody(request));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid body");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ success: false, error: "La demande est invalide ou trop volumineuse." }, { status: 400 });
  }
  const name = field(body.name, 120);
  const company = field(body.company, 120);
  const email = field(body.email, 160).toLowerCase();
  const phone = field(body.phone, 30);
  const service = field(body.service, 120);
  const location = field(body.location, 120);
  const message = field(body.message, 3000);
  const elapsed = Date.now() - Number(body.startedAt);
  if (field(body.website, 200) || !Number.isFinite(elapsed) || elapsed < 2000) {
    return NextResponse.json({ success: false, error: "La demande n’a pas pu être validée. Veuillez réessayer." }, { status: 400 });
  }
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !services.includes(service) || !location || message.length < 20) {
    return NextResponse.json({ success: false, error: "Merci de vérifier les champs obligatoires et de décrire votre besoin en 20 caractères minimum." }, { status: 400 });
  }

  const id = crypto.randomUUID();
  try {
    const stored = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/quote_requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, Prefer: "return=minimal" },
      body: JSON.stringify({ id, name, company, email, phone, service, location, message }),
      cache: "no-store",
    });
    if (!stored.ok) {
      console.error("[devis] Échec de l’enregistrement Supabase :", stored.status);
      return NextResponse.json({ success: false, error: "La demande n’a pas pu être enregistrée. Écrivez-nous à contact@warabasecurity.fr." }, { status: 502 });
    }
  } catch (error) {
    console.error("[devis] Supabase inaccessible :", error);
    return NextResponse.json({ success: false, error: "La demande n’a pas pu être enregistrée. Écrivez-nous à contact@warabasecurity.fr." }, { status: 502 });
  }

  try {
    const notification = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${resendKey}` },
      body: JSON.stringify({
        from: sender,
        to: ["contact@warabasecurity.fr"],
        reply_to: email,
        subject: "Nouvelle demande de devis Waraba Security",
        text: `Référence : ${id}\nNom : ${name}\nEntreprise : ${company || "Non renseignée"}\nE-mail : ${email}\nTéléphone : ${phone || "Non renseigné"}\nPrestation : ${service}\nVille : ${location}\n\nBesoin :\n${message}`,
      }),
      cache: "no-store",
    });
    if (!notification.ok) {
      console.error("[devis] Notification Resend échouée :", notification.status, "référence :", id);
      return NextResponse.json({ success: true, notificationSent: false }, { status: 202 });
    }
  } catch (error) {
    console.error("[devis] Resend inaccessible, référence :", id, error);
    return NextResponse.json({ success: true, notificationSent: false }, { status: 202 });
  }
  return NextResponse.json({ success: true, notificationSent: true });
}
