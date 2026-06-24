const RESEND_API_URL = "https://api.resend.com/emails";
const DEFAULT_TO_EMAIL = "info@nbhinternational.com";
const DEFAULT_FROM_EMAIL = "NBH International <info@nbhinternational.com>";

const FIELD_LABELS = {
  name: "Name",
  email: "Email",
  phone: "Phone / WhatsApp",
  country: "Country",
  brand: "Car Brand",
  model: "Model / Year",
  vin: "VIN / Chassis Number",
  part: "Part / OEM Number",
  partType: "Part Type",
  preference: "Supply Preference",
  message: "Requirement Details",
  details: "Parts Details",
  urgency: "Urgency"
};

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function normalizePayload(body = {}) {
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const fields = body.fields && typeof body.fields === "object" ? body.fields : {};
  return {
    source: String(body.source || "Website inquiry").trim(),
    fields: Object.fromEntries(
      Object.entries(fields).map(([key, value]) => [key, String(value || "").trim()])
    )
  };
}

function formatLabel(key) {
  if (FIELD_LABELS[key]) return FIELD_LABELS[key];
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase());
}

function getRows(fields) {
  return Object.entries(fields)
    .filter(([, value]) => value)
    .map(([key, value]) => ({
      label: formatLabel(key),
      value
    }));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function emailShell({ title, preheader, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f0fafa;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f0fafa;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border:1px solid #d8eef0;border-radius:20px;overflow:hidden;box-shadow:0 18px 45px rgba(0,161,150,0.12);">
          <tr>
            <td style="height:6px;background:linear-gradient(90deg,#00c2d1 0%,#00a196 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:28px 32px 8px;">
              <div style="font-size:12px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#00a196;">NBH International FZ LLC</div>
              <h1 style="margin:10px 0 0;font-size:28px;line-height:1.2;color:#0b1120;">${escapeHtml(title)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 32px 32px;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px 28px;background:#f7fcfd;border-top:1px solid #e2ebf3;">
              <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#64748b;">
                NBH International FZ LLC · Auto Spare Parts &amp; Accessories
              </p>
              <p style="margin:0;font-size:13px;line-height:1.6;">
                <a href="mailto:info@nbhinternational.com" style="color:#00a196;text-decoration:none;font-weight:700;">info@nbhinternational.com</a>
                &nbsp;·&nbsp;
                <a href="https://nbhinternational.com" style="color:#00a196;text-decoration:none;font-weight:700;">nbhinternational.com</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildRowsTable(rows) {
  if (!rows.length) {
    return `<p style="margin:0;color:#64748b;">No details were provided.</p>`;
  }

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:separate;border-spacing:0 10px;">
    ${rows
      .map(
        ({ label, value }) => `
      <tr>
        <td style="width:38%;padding:14px 16px;background:#f7fcfd;border:1px solid #e2ebf3;border-radius:12px 0 0 12px;font-size:13px;font-weight:700;color:#0b1120;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:14px 16px;background:#ffffff;border:1px solid #e2ebf3;border-left:0;border-radius:0 12px 12px 0;font-size:14px;line-height:1.6;color:#334155;vertical-align:top;">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
      </tr>`
      )
      .join("")}
  </table>`;
}

function buildAdminMessage({ source, fields }) {
  const rows = getRows(fields);
  const name = fields.name || "Website visitor";
  const part = fields.part || fields.partType || fields.brand || "parts inquiry";

  const text = [`New ${source}`, "", ...rows.map(({ label, value }) => `${label}: ${value}`)].join("\n");

  const html = emailShell({
    title: "New website inquiry",
    preheader: `${name} submitted a ${source.toLowerCase()}.`,
    bodyHtml: `
      <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#475569;">
        A new request was submitted through the NBH International website.
      </p>
      <div style="display:inline-block;margin:0 0 22px;padding:8px 14px;border-radius:999px;background:linear-gradient(90deg,rgba(0,194,209,0.14),rgba(0,161,150,0.14));font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#007f88;">
        ${escapeHtml(source)}
      </div>
      ${buildRowsTable(rows)}
      <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#64748b;">
        Reply directly to this email if the customer included a valid email address.
      </p>
    `
  });

  return { text, html, subject: `NBH Website Inquiry: ${name} - ${part}` };
}

function buildConfirmationMessage({ source, fields }) {
  const rows = getRows(fields);
  const name = fields.name || "there";
  const firstName = name.split(" ")[0] || name;

  const text = [
    `Hello ${firstName},`,
    "",
    "Thank you for contacting NBH International FZ LLC.",
    "We have received your inquiry and our team will review it shortly.",
    "",
    "Your submission:",
    ...rows.map(({ label, value }) => `${label}: ${value}`),
    "",
    "If you need to add more details, reply to this email or contact us at info@nbhinternational.com.",
    "",
    "NBH International FZ LLC"
  ].join("\n");

  const html = emailShell({
    title: "We received your inquiry",
    preheader: "Thank you for contacting NBH International. We will respond shortly.",
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:16px;line-height:1.7;color:#0f172a;">
        Hello <strong>${escapeHtml(firstName)}</strong>,
      </p>
      <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#475569;">
        Thank you for contacting <strong>NBH International FZ LLC</strong>. We have received your
        <span style="color:#00a196;font-weight:700;">${escapeHtml(source.toLowerCase())}</span>
        and our sales team will review it shortly.
      </p>
      <div style="margin:0 0 22px;padding:16px 18px;border-radius:14px;background:linear-gradient(90deg,rgba(0,194,209,0.1),rgba(0,161,150,0.08));border:1px solid rgba(0,194,209,0.18);">
        <p style="margin:0;font-size:14px;line-height:1.6;color:#0b1120;">
          <strong>What happens next?</strong><br>
          Our team typically responds within one business day. Please keep your phone and email available in case we need more details.
        </p>
      </div>
      <h2 style="margin:0 0 14px;font-size:16px;color:#0b1120;">Your submission summary</h2>
      ${buildRowsTable(rows)}
      <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#64748b;">
        Need to add more information? Reply to this email or write to
        <a href="mailto:info@nbhinternational.com" style="color:#00a196;text-decoration:none;font-weight:700;">info@nbhinternational.com</a>.
      </p>
    `
  });

  return {
    text,
    html,
    subject: "NBH International — We received your inquiry"
  };
}

async function sendEmail(apiKey, payload) {
  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const result = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, result };
}

module.exports = async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return response.status(500).json({ error: "Resend API key is not configured" });
  }

  const payload = normalizePayload(request.body);
  const customerEmail = payload.fields.email;
  const replyTo = isValidEmail(customerEmail) ? customerEmail : undefined;
  const from = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const to = process.env.INQUIRY_TO_EMAIL || DEFAULT_TO_EMAIL;

  const adminMessage = buildAdminMessage(payload);
  const adminSend = await sendEmail(apiKey, {
    from,
    to: [to],
    subject: adminMessage.subject,
    text: adminMessage.text,
    html: adminMessage.html,
    ...(replyTo ? { reply_to: replyTo } : {})
  });

  if (!adminSend.ok) {
    return response.status(adminSend.status).json({
      error: adminSend.result.message || "Unable to send inquiry"
    });
  }

  let confirmationId = null;

  if (replyTo) {
    const confirmation = buildConfirmationMessage(payload);
    const confirmationSend = await sendEmail(apiKey, {
      from,
      to: [replyTo],
      subject: confirmation.subject,
      text: confirmation.text,
      html: confirmation.html,
      reply_to: to
    });

    if (confirmationSend.ok) {
      confirmationId = confirmationSend.result.id;
    }
  }

  return response.status(200).json({
    ok: true,
    id: adminSend.result.id,
    confirmationSent: Boolean(confirmationId),
    confirmationId
  });
};
