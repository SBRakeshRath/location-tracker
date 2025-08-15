"use server";

import SendEmail, { SendIP } from "@/email/sendEmails";

export async function receiveIP(ip: string) {
  console.log("Received IP:", ip);

  try {
    await SendIP(ip);
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

export async function nameLocation(params: {
  latitude: number;
  longitude: number;
}) {
  console.log("Received location:", params);

  try {
    await SendEmail(`New location data received: ${JSON.stringify(params)} `);
  } catch (error) {
    console.error("Error sending email:", error);
  }
}
