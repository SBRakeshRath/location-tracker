import SendEmail from "@/email/sendEmails";
import { NextRequest } from "next/server";
import { json } from "stream/consumers";

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for");
  const headers = request.headers; // Assuming request.headers is a Headers object or similar
  const plainHeaders = Object.fromEntries(headers.entries());
  const jsonString = JSON.stringify(plainHeaders);

  await SendEmail(jsonString);

  return new Response("OK", {
    status: 200,
  });
}
