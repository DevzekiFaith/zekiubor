import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { SITE_CONFIG } from "@/lib/site-config";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cleanEmail = typeof body?.email === "string" ? body.email.trim() : "";

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const recipient = process.env.ADMIN_EMAIL || SITE_CONFIG.email;

    const emailResult = await sendEmail(
      recipient,
      "New Strategic Briefing Subscription",
      `
      <div style="font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; color: #0F172A;">
        <h2 style="color: #142B54;">New Insights Dispatch Subscriber</h2>
        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        <p><strong>Source:</strong> ${SITE_CONFIG.domain}/newsletter</p>
      </div>
      `
    );

    if (!emailResult.success) {
      console.error("Email service failure:", emailResult.error);
      return NextResponse.json(
        { success: false, error: "Unable to process subscription right now." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter form error:", error);
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
