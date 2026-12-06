"use server";

import { toEnDigits } from "@/lib/format";

export type CallbackState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: { phone?: string; message?: string };
  fields?: { phone: string; message: string };
};

const MOBILE = /^(?:\+98|0098|0)?9\d{9}$/;
const LANDLINE = /^0[1-8]\d{9}$/;

/**
 * Callback request. The site is a static mock with no database, so the request
 * is validated on the server and acknowledged, but not stored anywhere.
 */
export async function requestCallback(_prev: CallbackState, formData: FormData): Promise<CallbackState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("website") ?? "").trim()) {
    return { status: "success", message: "درخواست شما ثبت شد." };
  }

  const rawPhone = String(formData.get("phone") ?? "").slice(0, 40);
  const rawMessage = String(formData.get("message") ?? "").slice(0, 1000);
  const phone = toEnDigits(rawPhone).replace(/[\s\-()]/g, "");
  const message = rawMessage.trim();

  const errors: CallbackState["errors"] = {};
  if (!phone) errors.phone = "شماره‌ی تماس رو وارد کنید.";
  else if (!MOBILE.test(phone) && !LANDLINE.test(phone)) errors.phone = "شماره درست نیست. مثلاً ۰۹۱۱۱۲۳۴۵۶۷ یا ۰۱۷۳۲۲۲۴۴۵۵";

  if (message.length < 5) errors.message = "پیامتون رو کمی کامل‌تر بنویسید (حداقل ۵ حرف).";
  else if (message.length > 600) errors.message = "پیام حداکثر ۶۰۰ حرف می‌تونه باشه.";

  if (errors.phone || errors.message) {
    return { status: "error", errors, fields: { phone: rawPhone, message: rawMessage } };
  }

  return {
    status: "success",
    message: "درخواستتون ثبت شد. همکارهای ما تا یک ساعت آینده (در ساعت کاری) باهاتون تماس می‌گیرن.",
  };
}
