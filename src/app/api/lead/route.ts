import { Resend } from "resend";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  mobile: z.string().trim().min(8).max(20),
  email: z.string().trim().email().max(160),
  program: z.enum(["GDBA + BBA (3 Years)", "PGPM + MBA (2 Years)"]),
  middleName: z.string().optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "Please check your details and try again." },
      { status: 400 },
    );
  }

  const { name, mobile, email, program, middleName } = parsed.data;

  if (middleName && middleName.trim().length > 0) {
    return Response.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFICATION_EMAIL;
  const from =
    process.env.RESEND_FROM_EMAIL ??
    "Amity Pune Leads <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return Response.json(
      {
        ok: false,
        error:
          "Lead email is not configured yet. Add RESEND_API_KEY and LEAD_NOTIFICATION_EMAIL to your environment.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);

  const text = [
    `New enquiry — Amity Pune landing page`,
    ``,
    `Name: ${name}`,
    `Mobile: ${mobile}`,
    `Email: ${email}`,
    `Program: ${program}`,
  ].join("\n");

  const html = `
    <h2>New enquiry — Amity Pune</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Mobile:</strong> ${escapeHtml(mobile)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Program:</strong> ${escapeHtml(program)}</p>
  `;

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `New lead: ${name} — ${program}`,
    text,
    html,
  });

  if (error) {
    return Response.json(
      { ok: false, error: "Could not send email. Please try again shortly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
