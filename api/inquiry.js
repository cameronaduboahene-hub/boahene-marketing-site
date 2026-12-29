// Vercel serverless function: receives the contact form.
// Delivery options (configure in Vercel → Project → Settings → Environment Variables):
//   INQUIRY_WEBHOOK_URL  - any webhook (Zapier, Make, Google Apps Script) that receives JSON
//   RESEND_API_KEY + INQUIRY_TO (+ optional INQUIRY_FROM) - email via resend.com
// At least one must be set, or the form reports that it cannot send.

const SERVICES = [
  "Custom Website Design",
  "Website Redesign",
  "SEO & Online Visibility",
  "Lead Generation",
  "Digital Marketing",
  "Not sure yet",
];
const BUDGETS = ["Under $1,500", "$1,500 to $3,000", "$3,000 to $6,000", "$6,000+", "Not sure yet"];

const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function validate(raw) {
  const d = {
    fullName: clean(raw.fullName, 120),
    businessName: clean(raw.businessName, 160),
    email: clean(raw.email, 200),
    phone: clean(raw.phone, 40),
    service: clean(raw.service, 60),
    websiteUrl: clean(raw.websiteUrl, 300),
    budget: clean(raw.budget, 40),
    details: clean(raw.details, 4000),
    company: clean(raw.company, 200),
  };
  const errors = {};
  if (d.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (d.businessName.length < 2) errors.businessName = "Please enter your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) errors.email = "Please enter a valid email address.";
  if (!/^[0-9+().\-\s]{7,25}$/.test(d.phone) || d.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number.";
  if (!SERVICES.includes(d.service)) errors.service = "Please choose a service.";
  if (d.websiteUrl && !/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(d.websiteUrl))
    errors.websiteUrl = "Please enter a valid website address, or leave it blank.";
  if (!BUDGETS.includes(d.budget)) errors.budget = "Please choose a budget range.";
  return { data: d, errors };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }
  const wantsHtml = !(req.headers["content-type"] || "").includes("application/json");
  const body = typeof req.body === "object" && req.body ? req.body : {};
  const { data, errors } = validate(body);

  const reply = (status, payload) => {
    if (wantsHtml) {
      if (payload.ok) {
        res.statusCode = 303;
        res.setHeader("Location", "/thank-you/");
        return res.end();
      }
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      return res.status(status).send(`<!doctype html><meta charset="utf-8"><title>Form error</title><p>${esc(payload.error || "Please check the form and try again.")}</p><p><a href="/contact/">Back to the form</a></p>`);
    }
    return res.status(status).json(payload);
  };

  if (data.company) return reply(200, { ok: true }); // honeypot: silently accept bots
  if (Object.keys(errors).length) return reply(422, { ok: false, errors, error: "Please fix the highlighted fields." });

  const ref = `BM-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const payload = { reference: ref, submittedAt, ...data };
  delete payload.company;

  const { INQUIRY_WEBHOOK_URL, RESEND_API_KEY, INQUIRY_TO, INQUIRY_FROM } = process.env;
  if (!INQUIRY_WEBHOOK_URL && !(RESEND_API_KEY && INQUIRY_TO)) {
    return reply(503, { ok: false, error: "Online requests are not set up yet. Please email us directly." });
  }

  const jobs = [];
  if (INQUIRY_WEBHOOK_URL) {
    jobs.push(
      fetch(INQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).then((r) => {
        if (!r.ok) throw new Error(`webhook ${r.status}`);
      }),
    );
  }
  if (RESEND_API_KEY && INQUIRY_TO) {
    const rows = [
      ["Name", data.fullName],
      ["Business", data.businessName],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Service", data.service],
      ["Current website", data.websiteUrl || "None"],
      ["Budget", data.budget],
      ["Details", data.details || "None"],
    ];
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: INQUIRY_FROM || "Boahene Marketing <onboarding@resend.dev>",
          to: INQUIRY_TO.split(",").map((s) => s.trim()),
          reply_to: data.email,
          subject: `New inquiry ${ref}: ${data.businessName} (${data.service})`,
          html: `<h2>New project inquiry ${ref}</h2><table cellpadding="6">${rows
            .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
            .join("")}</table>`,
        }),
      }).then((r) => {
        if (!r.ok) throw new Error(`resend ${r.status}`);
      }),
    );
  }

  const results = await Promise.allSettled(jobs);
  if (results.every((r) => r.status === "rejected")) {
    console.error("Inquiry delivery failed", results);
    return reply(502, { ok: false, error: "We could not send your request. Please try again or email us directly." });
  }
  return reply(200, { ok: true, reference: ref });
}
