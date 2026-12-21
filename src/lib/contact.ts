import { SITE_CONFIG, type DepartmentEmail } from "@/data/site";

export function buildWhatsAppUrl(message: string): string {
  const normalizedPhone = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${normalizedPhone}?text=${encodedText}`;
}

export function buildMailtoUrl(
  subject: string,
  body?: string,
  email: string = SITE_CONFIG.primaryEmail,
): string {
  const params = new URLSearchParams();
  if (subject.trim()) {
    params.set("subject", subject.trim());
  }
  if (body?.trim()) {
    params.set("body", body.trim());
  }
  const query = params.toString();
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

export function getActiveEmails(): DepartmentEmail[] {
  return SITE_CONFIG.departmentEmails.filter((item) => item.active);
}
