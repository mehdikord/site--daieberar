"use client";

import { useActionState, useEffect, useRef } from "react";
import { CircleCheck, LoaderCircle, PhoneCall } from "lucide-react";
import { toast } from "sonner";
import { requestCallback, type CallbackState } from "@/app/contact/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initial: CallbackState = { status: "idle" };

export function CallbackForm() {
  const [state, formAction, pending] = useActionState(requestCallback, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      toast.success("درخواست تماس ثبت شد");
      formRef.current?.reset();
    } else if (state.status === "error") {
      toast.error("فرم رو بررسی کنید");
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <span className="grid size-14 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-700">
          <CircleCheck className="size-7" aria-hidden />
        </span>
        <p className="type-display text-3xl text-jangal-900">درخواست تماس ثبت شد</p>
        <p className="leading-8 text-muted-foreground">{state.message}</p>
      </div>
    );
  }

  const fieldClass =
    "rounded-2xl border-jangal-900/15 bg-rice-50 text-base text-jangal-900 placeholder:text-jangal-900/35 focus-visible:border-saffron-500 focus-visible:ring-saffron-500/25 aria-invalid:border-zereshk-500";

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-6">
      {/* Honeypot for bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          وبسایت
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone" className="text-sm font-semibold text-jangal-900">
          شماره‌ی تماس
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          required
          placeholder="۰۹۱۱ ۱۲۳ ۴۵۶۷"
          defaultValue={state.fields?.phone}
          aria-invalid={!!state.errors?.phone}
          aria-describedby={state.errors?.phone ? "phone-error" : undefined}
          className={`h-13 px-4 text-right placeholder:text-right ${fieldClass}`}
        />
        {state.errors?.phone && (
          <p id="phone-error" className="text-sm text-zereshk-600">
            {state.errors.phone}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-sm font-semibold text-jangal-900">
          پیام
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={600}
          placeholder="مثلاً: برای پنجشنبه شب ۴۰ پرس قرمه گوشت می‌خوام؛ لطفاً تماس بگیرید."
          defaultValue={state.fields?.message}
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
          className={`min-h-36 px-4 py-3 leading-7 ${fieldClass}`}
        />
        {state.errors?.message && (
          <p id="message-error" className="text-sm text-zereshk-600">
            {state.errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-saffron-500 text-base font-bold text-jangal-900 transition-[transform,opacity] duration-150 active:scale-[0.98] disabled:opacity-70"
      >
        {pending ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <PhoneCall className="size-5" aria-hidden />}
        {pending ? "در حال ارسال…" : "ثبت درخواست تماس"}
      </button>
      <p className="text-center text-xs leading-6 text-muted-foreground">شماره‌ی شما فقط برای همین تماس استفاده می‌شه.</p>
    </form>
  );
}
