import { fr } from "@/i18n/dictionaries/fr";
import { clientKey, deliverToClinic, isRateLimited, str } from "@/lib/server/deliver";
import { validateContact, type ContactInput } from "@/lib/validation";

const noStore = { "Cache-Control": "no-store" };

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400, headers: noStore });
  }

  if (str(body.website)) return Response.json({ ok: true }, { headers: noStore });
  if (isRateLimited(clientKey(req))) return Response.json({ ok: false }, { status: 429, headers: noStore });

  const input: ContactInput = {
    fullName: str(body.fullName, 200),
    phone: str(body.phone, 40),
    email: str(body.email, 200),
    subject: str(body.subject, 300),
    message: str(body.message, 2000),
    consent: body.consent === true,
  };
  const errors = validateContact(input);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422, headers: noStore });

  const f = fr.contact.form;
  const result = await deliverToClinic(
    `Message du site — ${input.subject.trim() || input.fullName.trim()}`,
    [
      [f.fullName, input.fullName.trim()],
      [f.phone, input.phone.trim() || "—"],
      [f.email, input.email.trim() || "—"],
      [f.subject, input.subject.trim() || "—"],
      [f.message, input.message.trim()],
      ["Langue du site", body.locale === "ar" ? "Arabe" : "Français"],
    ],
    input.email.trim() || undefined,
  );

  if (result === "sent" || result === "simulated") return Response.json({ ok: true }, { headers: noStore });
  return Response.json({ ok: false }, { status: 502, headers: noStore });
}
