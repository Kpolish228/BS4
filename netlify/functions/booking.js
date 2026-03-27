exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method Not Allowed" });
  }

  const contentType = event.headers["content-type"] || event.headers["Content-Type"] || "";
  const payload = parseBody(event.body || "", contentType);

  const name = String(payload.name || "").trim();
  const phone = String(payload.phone || "").trim();
  const consent = String(payload.consent || "").toLowerCase();

  if (!name || name.length < 2) {
    return jsonResponse(400, { error: "Invalid name" });
  }

  if (!phone || phone.replace(/\D/g, "").length < 10) {
    return jsonResponse(400, { error: "Invalid phone" });
  }

  if (!["on", "true", "1", "yes"].includes(consent)) {
    return jsonResponse(400, { error: "Consent is required" });
  }

  const booking = {
    name,
    phone,
    service: String(payload.service || ""),
    barber: String(payload.barber || ""),
    notes: String(payload.notes || ""),
    quickBooking: Boolean(payload.quickBooking),
    lang: String(payload.lang || "en"),
    submittedAt: new Date().toISOString(),
    ip: event.headers["x-forwarded-for"] || "",
    userAgent: event.headers["user-agent"] || ""
  };

  const webhookUrl = process.env.BOOKING_WEBHOOK_URL || "";
  if (webhookUrl) {
    const webhookResult = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Booking-Token": process.env.BOOKING_WEBHOOK_TOKEN || ""
      },
      body: JSON.stringify(booking)
    });

    if (!webhookResult.ok) {
      return jsonResponse(502, { error: "Booking webhook failed" });
    }
  }

  return jsonResponse(200, { ok: true });
};

function parseBody(body, contentType) {
  if (contentType.includes("application/json")) {
    try {
      return JSON.parse(body);
    } catch (_error) {
      return {};
    }
  }

  const params = new URLSearchParams(body);
  const out = {};
  for (const [key, value] of params.entries()) {
    out[key] = value;
  }
  return out;
}

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify(payload)
  };
}
