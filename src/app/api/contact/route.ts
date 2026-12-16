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

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      organisation,
      email,
      challengeNature,
      supportType,
      projectDescription,
      website,
      submittedAfterMs,
    } = body ?? {};

    // Honeypot & basic bot-timing check
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ success: true });
    }
    if (typeof submittedAfterMs === "number" && submittedAfterMs < 800) {
      return NextResponse.json(
        { success: false, error: "Please take a moment to complete the form." },
        { status: 400 }
      );
    }

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanOrg = typeof organisation === "string" ? organisation.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim() : "";
    const cleanChallenge =
      typeof challengeNature === "string" ? challengeNature.trim() : "General Strategic Inquiry";
    const cleanSupport =
      typeof supportType === "string" ? supportType.trim() : "Advisory Consultation";
    const cleanDescription =
      typeof projectDescription === "string" ? projectDescription.trim() : "";

    if (!cleanName || !cleanOrg || !cleanEmail || !cleanDescription) {
      return NextResponse.json(
        { success: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!isValidEmail(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (cleanDescription.length > 5000) {
      return NextResponse.json(
        { success: false, error: "Project description exceeds the 5,000-character limit." },
        { status: 400 }
      );
    }

    const recipient = process.env.ADMIN_EMAIL || SITE_CONFIG.email;

    const emailResult = await sendEmail(
      recipient,
      `Consultation Enquiry: ${cleanOrg} — ${cleanChallenge}`,
      `
      <div style="font-family: Arial, sans-serif; padding: 24px; line-height: 1.6; color: #0F172A;">
        <h2 style="color: #142B54; margin-bottom: 16px;">New Consultation Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
        <p><strong>Organisation:</strong> ${escapeHtml(cleanOrg)}</p>
        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        <p><strong>Nature of Business Challenge:</strong> ${escapeHtml(cleanChallenge)}</p>
        <p><strong>Type of Support Required:</strong> ${escapeHtml(cleanSupport)}</p>
        <p><strong>Brief Project Description:</strong></p>
        <div style="background: #F8F9FA; border-left: 3px solid #142B54; padding: 14px; white-space: pre-wrap;">
          ${escapeHtml(cleanDescription)}
        </div>
      </div>
      `
    );

    if (!emailResult.success) {
      console.error("Email service failure:", emailResult.error);
      return NextResponse.json(
        {
          success: false,
          error: `Unable to transmit enquiry right now. Please email ${SITE_CONFIG.email} directly.`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
