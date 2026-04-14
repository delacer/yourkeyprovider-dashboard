import { Twilio } from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromPhone = process.env.TWILIO_WHATSAPP_NUMBER;

const client = new Twilio(accountSid, authToken);

export async function sendWhatsApp(to: string, message: string) {
  try {
    // Ensure the number is in international format for SA (+27...)
    const formattedTo = to.startsWith('+') ? to : `+27${to.slice(1)}`;
    
    const response = await client.messages.create({
      from: `whatsapp:${fromPhone}`,
      to: `whatsapp:${formattedTo}`,
      body: message,
    });
    
    return { success: true, sid: response.sid };
  } catch (error) {
    console.error("WhatsApp Error:", error);
    return { success: false, error };
  }
}