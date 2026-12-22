import dotenv from "dotenv";
import twilio from "twilio";

dotenv.config();

const formatWhatsAppAddress = (phoneNumber) => {
  const trimmedPhoneNumber = phoneNumber.trim();
  return trimmedPhoneNumber.startsWith("whatsapp:")
    ? trimmedPhoneNumber
    : `whatsapp:${trimmedPhoneNumber}`;
};

export const sendWhatsAppMessage = async (to, body) => {
  if (typeof to !== "string" || !to.trim()) {
    throw new TypeError("A recipient phone number is required");
  }

  if (typeof body !== "string" || !body.trim()) {
    throw new TypeError("A non-empty message body is required");
  }

  const { TWILIO_ACCOUNT_SID, TWILIO_TOKEN, TWILIO_WHATSAPP_FROM } =
    process.env;

  if (!TWILIO_ACCOUNT_SID || !TWILIO_TOKEN || !TWILIO_WHATSAPP_FROM) {
    throw new Error(
      "TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_WHATSAPP_FROM must be configured",
    );
  }

  const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_TOKEN);

  return client.messages.create({
    from: formatWhatsAppAddress(TWILIO_WHATSAPP_FROM),
    to: formatWhatsAppAddress(to),
    body,
  });
};