import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { checkContactRateLimit } from "@/lib/contact-rate-limit";

export const runtime = "nodejs";

function json(body: object, status = 200, extraHeaders: Record<string, string> = {}) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extraHeaders },
  });
}

export async function POST(request: NextRequest) {
  let submitted: unknown;
  try {
    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      submitted = await request.json();
    } else if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const values = Object.fromEntries(formData.entries());
      submitted = {
        ...values,
        privacyConsent: values.privacyConsent === "on",
      };
    } else {
      return json({ message: "Submit the form using the supported format." }, 415);
    }
  } catch {
    return json({ message: "Submit the form using the supported format." }, 400);
  }

  const result = contactSchema.safeParse(submitted);
  if (!result.success) {
    return json({
      message: "Please review the highlighted fields.",
      errors: result.error.flatten().fieldErrors,
    }, 400);
  }

  const form = result.data;
  if (form.website !== "") {
    return json({ message: "The form could not be accepted. Please review the fields and try again." }, 400);
  }

  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  let rateLimit;
  try {
    rateLimit = await checkContactRateLimit(clientIp);
  } catch {
    console.error("Contact form rate limiting is unavailable.");
    return json({ message: "The enquiry service is temporarily unavailable. Please try again later." }, 503);
  }

  if (!rateLimit.allowed) {
    return json(
      { message: "Too many submissions. Please wait before trying again." },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) },
    );
  }

  const mode = process.env.SITE_MODE ?? "demo";
  if (mode === "demo") {
    return json({
      mode: "demo",
      sent: false,
      message: "DEMO ONLY: The form was validated. No form details were sent or stored.",
    });
  }
  if (mode !== "production") {
    console.error("Contact form SITE_MODE is invalid.");
    return json({ message: "The enquiry service is not configured." }, 503);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !recipient || !sender) {
    console.error("Production contact email configuration is incomplete.");
    return json({ message: "The enquiry service is not configured." }, 503);
  }

  const emailBody = [
    "Website enquiry",
    "",
    `Name: ${form.name}`,
    `Company: ${form.company || "Not provided"}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone || "Not provided"}`,
    `Service: ${form.service}`,
    "",
    "Message:",
    form.message,
  ].join("\n");

  let deliveryResponse: Response;
  try {
    deliveryResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: form.email,
        subject: `Website enquiry: ${form.service}`,
        text: emailBody,
      }),
      cache: "no-store",
    });
  } catch {
    console.error("Contact form email provider could not be reached.");
    return json({ message: "Your enquiry could not be sent. Please try again later." }, 502);
  }

  if (!deliveryResponse.ok) {
    console.error("Contact form email provider rejected the request.", {
      status: deliveryResponse.status,
    });
    return json({ message: "Your enquiry could not be sent. Please try again later." }, 502);
  }

  return json({
    mode: "production",
    sent: true,
    message: "Thank you. Your enquiry has been sent.",
  });
}
