import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  const notificationEmail = process.env.NOTIFICATION_EMAIL;

  if (!notificationEmail) {
    return NextResponse.json(
      { error: "NOTIFICATION_EMAIL not configured" },
      { status: 500 }
    );
  }

  const timestamp = new Date().toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });

  try {
    await resend.emails.send({
      from: "Valentine Notification <onboarding@resend.dev>",
      to: notificationEmail,
      subject: "She said YES! 💖",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #e11d48; text-align: center;">She said YES! 💖</h1>
          <p style="font-size: 18px; text-align: center; color: #333;">
            Your Valentine clicked "Yes" on your special page!
          </p>
          <p style="font-size: 14px; text-align: center; color: #666;">
            Clicked at: ${timestamp}
          </p>
          <div style="text-align: center; margin-top: 30px;">
            <span style="font-size: 48px;">💕🎉💕</span>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send notification email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
