import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const RECIPIENT_EMAIL = "marckleyman4@gmail.com";

function getRequiredString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function missingSmtpConfig() {
  return !process.env.SMTP_HOST || !process.env.SMTP_PORT || !process.env.SMTP_USER || !process.env.SMTP_PASS;
}

export async function POST(request: Request) {
  try {
    if (missingSmtpConfig()) {
      return NextResponse.json(
        {
          message:
            "Email backend is installed, but SMTP credentials are missing. Add SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS to .env.local.",
        },
        { status: 503 },
      );
    }

    const formData = await request.formData();
    const name = getRequiredString(formData, "name");
    const email = getRequiredString(formData, "email");
    const phone = getRequiredString(formData, "phone");
    const service = getRequiredString(formData, "service");
    const goals = getRequiredString(formData, "goals");
    const adaptiveNeeds = getRequiredString(formData, "adaptiveNeeds");

    if (!name || !email || !goals) {
      return NextResponse.json(
        { message: "Please include your name, email, and goals." },
        { status: 400 },
      );
    }

    const files = formData
      .getAll("files")
      .filter((file): file is File => file instanceof File && file.size > 0);

    const oversizedFile = files.find((file) => file.size > MAX_FILE_SIZE);
    if (oversizedFile) {
      return NextResponse.json(
        { message: `${oversizedFile.name} is larger than the 10 MB file limit.` },
        { status: 400 },
      );
    }

    const attachments = await Promise.all(
      files.map(async (file) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()),
        contentType: file.type || "application/octet-stream",
      })),
    );

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const safe = {
      name: escapeHtml(name),
      email: escapeHtml(email),
      phone: escapeHtml(phone || "Not provided"),
      service: escapeHtml(service || "Not selected"),
      goals: escapeHtml(goals),
      adaptiveNeeds: escapeHtml(adaptiveNeeds || "Not provided"),
    };

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"${siteConfig.name}" <${process.env.SMTP_USER}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New Potential of Human consultation request from ${name}`,
      text: [
        "New Potential of Human consultation request",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Preferred service: ${service || "Not selected"}`,
        "",
        "Goals:",
        goals,
        "",
        "Adaptive needs / conditions:",
        adaptiveNeeds || "Not provided",
        "",
        `Files attached: ${attachments.length}`,
      ].join("\n"),
      html: `
        <h1>New Potential of Human consultation request</h1>
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Email:</strong> ${safe.email}</p>
        <p><strong>Phone:</strong> ${safe.phone}</p>
        <p><strong>Preferred service:</strong> ${safe.service}</p>
        <h2>Goals</h2>
        <p>${safe.goals.replaceAll("\n", "<br>")}</p>
        <h2>Adaptive needs / conditions</h2>
        <p>${safe.adaptiveNeeds.replaceAll("\n", "<br>")}</p>
        <p><strong>Files attached:</strong> ${attachments.length}</p>
      `,
      attachments,
    });

    return NextResponse.json({
      message: "Your request was sent to Marc. He will follow up soon.",
    });
  } catch (error) {
    console.error("Contact form email failed", error);
    return NextResponse.json(
      { message: "The message could not be sent. Please email Marc directly at marckleyman4@gmail.com." },
      { status: 500 },
    );
  }
}
