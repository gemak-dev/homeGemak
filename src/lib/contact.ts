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
  const parts: string[] = [];
  if (subject.trim()) {
    parts.push(`subject=${encodeURIComponent(subject.trim())}`);
  }
  if (body?.trim()) {
    parts.push(`body=${encodeURIComponent(body.trim())}`);
  }
  return parts.length > 0 ? `mailto:${email}?${parts.join("&")}` : `mailto:${email}`;
}

export function getActiveEmails(): DepartmentEmail[] {
  return SITE_CONFIG.departmentEmails.filter((item) => item.active);
}
