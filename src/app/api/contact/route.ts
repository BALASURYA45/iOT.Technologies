import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { z } from "zod";

const ContactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160),
  phoneNumber: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number.")
    .max(40),
  companyName: z
    .string()
    .trim()
    .min(1, "Please enter your company or organization name.")
    .max(140),
  country: z.string().trim().min(2, "Please specify your country.").max(100),
  serviceRequired: z
    .string()
    .trim()
    .min(2, "Please select a service.")
    .max(120),
  estimatedBudget: z
    .string()
    .trim()
    .min(2, "Please select an estimated budget range.")
    .max(100),
  projectTimeline: z
    .string()
    .trim()
    .min(2, "Please select a target project timeline.")
    .max(100),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please provide at least 20 characters describing your project.")
    .max(4000),
  // Anti-spam honeypot & timing field
  website: z.string().optional(),
  formStartedAt: z.number().optional(),
});

// Simple per-IP in-memory rate limit (resets per server instance)
const rateBucket = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 8;
  const current = rateBucket.get(ip);

  if (!current || current.resetAt < now) {
    rateBucket.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (current.count >= maxRequests) {
    return true;
  }

  current.count += 1;
  return false;
}

interface StoredInquiry {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  country: string;
  serviceRequired: string;
  estimatedBudget: string;
  projectTimeline: string;
  projectDescription: string;
  deliveryChannels: string[];
}

async function persistInquiryLocally(entry: StoredInquiry) {
  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "inquiries.json");
  await fs.mkdir(dataDir, { recursive: true });

  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.unshift(entry);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many inquiries submitted in a short period. Please try again in a few minutes.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = ContactSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot spam protection
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: "INDOT-RECEIVED",
        message: "Thank you. Your inquiry has been received.",
      });
    }

    // Sub-1.2s automated bot submission check
    if (
      typeof data.formStartedAt === "number" &&
      Date.now() - data.formStartedAt < 1200
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Submission blocked by anti-spam protection. Please take a moment and submit again.",
        },
        { status: 400 }
      );
    }

    const referenceId = `INDOT-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    const deliveryChannels: string[] = [];

    // 1) Optional SMTP Delivery via Nodemailer
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL ||
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      "indo.tamiltechnologies@gmail.com";

    const emailSubject = `[indO.Tamil Inquiry ${referenceId}] ${data.serviceRequired} — ${data.companyName}`;
    const emailText = [
      `Reference ID: ${referenceId}`,
      `Received At: ${receivedAt}`,
      `Full Name: ${data.fullName}`,
      `Business Email: ${data.businessEmail}`,
      `Phone Number: ${data.phoneNumber}`,
      `Company: ${data.companyName}`,
      `Country: ${data.country}`,
      `Service Required: ${data.serviceRequired}`,
      `Estimated Budget: ${data.estimatedBudget}`,
      `Project Timeline: ${data.projectTimeline}`,
      "",
      "Project Description:",
      data.projectDescription,
    ].join("\n");

    const emailHtml = `
      <div style="font-family:Inter,Arial,sans-serif;color:#06112F;max-width:640px;">
        <h2 style="color:#071B5E;">New Project Inquiry — ${escapeHtml(referenceId)}</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
        <p><strong>Business Email:</strong> ${escapeHtml(data.businessEmail)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phoneNumber)}</p>
        <p><strong>Company:</strong> ${escapeHtml(data.companyName)}</p>
        <p><strong>Country:</strong> ${escapeHtml(data.country)}</p>
        <p><strong>Service Required:</strong> ${escapeHtml(data.serviceRequired)}</p>
        <p><strong>Estimated Budget:</strong> ${escapeHtml(data.estimatedBudget)}</p>
        <p><strong>Timeline:</strong> ${escapeHtml(data.projectTimeline)}</p>
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;" />
        <p><strong>Project Description:</strong></p>
        <p style="white-space:pre-wrap;">${escapeHtml(data.projectDescription)}</p>
      </div>
    `;

    if (smtpHost && smtpUser && smtpPass && recipientEmail) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === "true",
          auth: { user: smtpUser, pass: smtpPass },
        });
        await transporter.sendMail({
          from: process.env.SMTP_FROM || smtpUser,
          to: recipientEmail,
          replyTo: data.businessEmail,
          subject: emailSubject,
          text: emailText,
          html: emailHtml,
        });
        deliveryChannels.push("smtp-email");
      } catch (err) {
        console.error("[contact-api] SMTP dispatch error:", err);
      }
    }

    // 2) Optional Resend API Delivery
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && recipientEmail) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from:
              process.env.SMTP_FROM ||
              "indO.Tamil Technologies <onboarding@resend.dev>",
            to: [recipientEmail],
            reply_to: data.businessEmail,
            subject: emailSubject,
            html: emailHtml,
          }),
        });
        if (res.ok) {
          deliveryChannels.push("resend-email");
        }
      } catch (err) {
        console.error("[contact-api] Resend dispatch error:", err);
      }
    }

    // 3) Optional CRM / Slack / Automation Webhook
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const hookRes = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceId,
            receivedAt,
            source: "indO.Tamil Technologies Website",
            inquiry: {
              fullName: data.fullName,
              businessEmail: data.businessEmail,
              phoneNumber: data.phoneNumber,
              companyName: data.companyName,
              country: data.country,
              serviceRequired: data.serviceRequired,
              estimatedBudget: data.estimatedBudget,
              projectTimeline: data.projectTimeline,
              projectDescription: data.projectDescription,
            },
          }),
        });
        if (hookRes.ok) {
          deliveryChannels.push("crm-webhook");
        }
      } catch (err) {
        console.error("[contact-api] Webhook dispatch error:", err);
      }
    }

    // Persist locally when writable (e.g., local dev / VPS); serverless hosts like Vercel are read-only
    try {
      await persistInquiryLocally({
        referenceId,
        receivedAt,
        fullName: data.fullName,
        businessEmail: data.businessEmail,
        phoneNumber: data.phoneNumber,
        companyName: data.companyName,
        country: data.country,
        serviceRequired: data.serviceRequired,
        estimatedBudget: data.estimatedBudget,
        projectTimeline: data.projectTimeline,
        projectDescription: data.projectDescription,
        deliveryChannels: [...deliveryChannels, "local-inquiry-log"],
      });
      deliveryChannels.push("local-inquiry-log");
    } catch (fsErr) {
      console.warn(
        "[contact-api] Local file storage skipped (read-only environment):",
        fsErr instanceof Error ? fsErr.message : fsErr
      );
    }

    if (deliveryChannels.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Contact delivery is not configured on this server yet. Please email indo.tamiltechnologies@gmail.com or reach us on WhatsApp (+91 9750009955).",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt,
        deliveryChannels,
        message:
          "Thank you for reaching out. Your project inquiry has been logged and routed to our team.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[contact-api] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not process your inquiry right now. Please try again or email us directly.",
      },
      { status: 500 }
    );
  }
}
