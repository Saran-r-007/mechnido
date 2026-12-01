const contactEndpoint = import.meta.env.VITE_FORMSPREE_CONTACT_ENDPOINT || "";
const bookingEndpoint =
  import.meta.env.VITE_FORMSPREE_BOOKING_ENDPOINT ||
  import.meta.env.VITE_FORMSPREE_CONTACT_ENDPOINT ||
  "";

export class EnquiryError extends Error {
  constructor(message, code = "SUBMISSION_FAILED") {
    super(message);
    this.name = "EnquiryError";
    this.code = code;
  }
}

export function isEmailServiceConfigured(type = "contact") {
  return Boolean(type === "booking" ? bookingEndpoint : contactEndpoint);
}

export async function submitEnquiry(type, payload) {
  const endpoint = type === "booking" ? bookingEndpoint : contactEndpoint;

  if (!endpoint) {
    throw new EnquiryError(
      "Online email delivery is not configured yet. Please send your enquiry directly to info@mechnido.com or use WhatsApp.",
      "NOT_CONFIGURED"
    );
  }

  const subject =
    type === "booking"
      ? `Booking enquiry — ${payload.product || "MECHNIDO"}`
      : "Website enquiry — MECHNIDO";

  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...payload,
        enquiryType: type,
        _subject: subject,
        source: "mechnido.com website",
      }),
    });
  } catch {
    throw new EnquiryError(
      "We could not reach the email service. Please check your connection and try again, or contact us on WhatsApp.",
      "NETWORK_ERROR"
    );
  }

  if (!response.ok) {
    let message = "The email service did not accept the enquiry. Please try again or contact us on WhatsApp.";
    try {
      const data = await response.json();
      if (data?.errors?.length) {
        message = data.errors.map((item) => item.message).join(" ");
      }
    } catch {
      // Keep the friendly fallback message.
    }
    throw new EnquiryError(message, "SERVICE_ERROR");
  }

  return true;
}
