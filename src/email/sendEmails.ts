const toSendEmail = "sbrakeshrath@gmail.com";

import nodemailer from "nodemailer";
export default async function SendEmail(data: any) {
  // Send email logic here

  const gmailAddress = process.env.GMAIL_ADDRESS;
  const gmailPassword = process.env.GMAIL_PASSWORD;

  if (!gmailAddress || !gmailPassword) {
    throw new Error("Missing Gmail credentials");
  }

  //  nodemailer set up

  // Send email
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailAddress,
      pass: gmailPassword,
    },
  });

  const mailOptions = {
    from: gmailAddress,
    to: toSendEmail,
    subject: "New Location Data",
    html: `<p>New location data received:</p><pre>${data}</pre>`, // Use preformatted text for better readability
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

export async function SendIP(ip: string) {
  // Send email logic here

  const gmailAddress = process.env.GMAIL_ADDRESS;
  const gmailPassword = process.env.GMAIL_PASSWORD;

  if (!gmailAddress || !gmailPassword) {
    throw new Error("Missing Gmail credentials");
  }

  //  nodemailer set up

  // Send email
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailAddress,
      pass: gmailPassword,
    },
  });

  const mailOptions = {
    from: gmailAddress,
    to: toSendEmail,
    subject: "New Location Data",
    html: `
    The IP address is: ${ip}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
  }
}
