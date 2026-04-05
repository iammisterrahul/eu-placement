"use server";

import emailjs from "@emailjs/nodejs";

const SERVICE_ID = process.env.EMAILJS_SERVICE_ID || "";
const PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY || "";
const PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY || "";

const TEMPLATES = {
  WELCOME: process.env.EMAILJS_TEMPLATE_WELCOME || "template_welcome",
  JOB_POSTED: process.env.EMAILJS_TEMPLATE_JOB_POSTED || "template_job_posted",
  JOB_APPROVED:
    process.env.EMAILJS_TEMPLATE_JOB_APPROVED || "template_job_approved",
  APPLICATION_RECEIVED:
    process.env.EMAILJS_TEMPLATE_APPLICATION || "template_application",
};

async function sendEmail(templateId: string, params: Record<string, string>) {
  if (!SERVICE_ID || !PUBLIC_KEY) {
    console.warn("EmailJS not configured, skipping email");
    return;
  }

  try {
    await emailjs.send(SERVICE_ID, templateId, params, {
      publicKey: PUBLIC_KEY,
      privateKey: PRIVATE_KEY,
    });
  } catch (error) {
    // Log but don't throw — emails are non-critical
    console.error("Failed to send email:", error);
  }
}

export async function sendWelcomeEmail(name: string, email: string) {
  await sendEmail(TEMPLATES.WELCOME, {
    to_name: name,
    to_email: email,
    message: `Welcome to EU Placement! Your account has been created successfully.`,
  });
}

export async function sendJobPostedEmail(
  recruiterEmail: string,
  recruiterName: string,
  jobTitle: string,
) {
  await sendEmail(TEMPLATES.JOB_POSTED, {
    to_name: recruiterName,
    to_email: recruiterEmail,
    job_title: jobTitle,
    message: `Your job "${jobTitle}" has been submitted and is pending admin approval.`,
  });
}

export async function sendJobApprovedEmail(
  recruiterEmail: string,
  recruiterName: string,
  jobTitle: string,
) {
  await sendEmail(TEMPLATES.JOB_APPROVED, {
    to_name: recruiterName,
    to_email: recruiterEmail,
    job_title: jobTitle,
    message: `Your job "${jobTitle}" has been approved and is now live!`,
  });
}

export async function sendApplicationReceivedEmail(
  recruiterEmail: string,
  recruiterName: string,
  applicantName: string,
  jobTitle: string,
) {
  await sendEmail(TEMPLATES.APPLICATION_RECEIVED, {
    to_name: recruiterName,
    to_email: recruiterEmail,
    applicant_name: applicantName,
    job_title: jobTitle,
    message: `${applicantName} has applied to your job "${jobTitle}".`,
  });
}
