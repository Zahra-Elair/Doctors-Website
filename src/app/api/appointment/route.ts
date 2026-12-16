import { enabledServices } from "@/config/site";
import { fr } from "@/i18n/dictionaries/fr";
import { clientKey, deliverToClinic, isRateLimited, str } from "@/lib/server/deliver";
import { validateAppointment, type AppointmentInput } from "@/lib/validation";

const noStore = { "Cache-Control": "no-store" };

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400, headers: noStore });
  }

  // Honeypot: pretend success to bots.
  if (str(body.website)) return Response.json({ ok: true }, { headers: noStore });

  if (isRateLimited(clientKey(req))) return Response.json({ ok: false }, { status: 429, headers: noStore });

  const input: AppointmentInput = {
    fullName: str(body.fullName, 200),
    phone: str(body.phone, 40),
    email: str(body.email, 200),
    date: str(body.date, 10),
    time: str(body.time, 20),
    type: str(body.type, 40),
    message: str(body.message, 2000),
    consent: body.consent === true,
  };
  const allowed = [...enabledServices.map((s) => s.id), "other"];
  // Allow "yesterday" to tolerate timezone differences between visitor and server.
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const errors = validateAppointment(input, allowed, yesterday);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422, headers: noStore });

  const f = fr.appointment.form;
  const typeLabel = input.type === "other" ? f.typeOther : fr.services.items[input.type as keyof typeof fr.services.items].title;
  const locale = body.locale === "ar" ? "Arabe" : "Français";

  const result = await deliverToClinic(
    `Demande de rendez-vous — ${input.fullName.trim()}`,
    [
      [f.fullName, input.fullName.trim()],
      [f.phone, input.phone.trim()],
      [f.email, input.email.trim() || "—"],
      [f.date, input.date],
      [f.time, f.timeOptions[input.time as keyof typeof f.timeOptions]],
      [f.type, typeLabel],
      [f.message, input.message.trim() || "—"],
      ["Langue du site", locale],
      ["Consentement", "Oui"],
    ],
    input.email.trim() || undefined,
  );

  if (result === "sent" || result === "simulated") return Response.json({ ok: true }, { headers: noStore });
  return Response.json({ ok: false }, { status: 502, headers: noStore });
}
