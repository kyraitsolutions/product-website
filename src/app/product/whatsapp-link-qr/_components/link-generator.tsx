"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, CheckCheck, Copy, Download, ExternalLink, Share2 } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { countryOptions, dialFor } from "@/data/countries";
import { data } from "../data";

export function LinkGenerator() {
  const { form, preview } = data;
  const [country, setCountry] = useState("IN");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  function generate(e: React.FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
    if (digits.length < 6) {
      setError("Enter a valid phone number.");
      return;
    }
    setError("");
    const text = message.trim();
    setLink(`https://wa.me/${dialFor(country)}${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`);
  }

  async function copy() {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function download() {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "whatsapp-qr.png";
    a.click();
  }

  async function share() {
    if (navigator.share) await navigator.share({ title: "Chat with us on WhatsApp", url: link }).catch(() => {});
    else copy();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
      <div className="rounded-[24px] border border-ky-border bg-ky-bg-surface p-6 shadow-ky-md sm:p-8">
        <h2 className="font-ky-heading text-xl font-semibold text-ky-text">{form.title}</h2>
        <form onSubmit={generate} className="mt-6 space-y-5">
          <Field id="wa-phone" label={form.phoneLabel} hint={form.phoneHint} error={error} required>
            <div className="flex gap-2">
              <SelectField
                value={country}
                onChange={setCountry}
                options={countryOptions}
                searchPlaceholder="Search country"
                className="w-[112px] shrink-0"
                renderValue={(o) => <span className="font-medium text-ky-text">{o.hint}</span>}
              />
              <Input id="wa-phone" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98765 43210" aria-invalid={!!error || undefined} />
            </div>
          </Field>
          <Field id="wa-message" label={form.messageLabel}>
            <Textarea id="wa-message" rows={4} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={form.messagePlaceholder} />
          </Field>
          <Button type="submit" size="lg" className="w-full">{form.button}</Button>
        </form>

        <AnimatePresence>
          {link && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-8 grid gap-6 border-t border-ky-border pt-8 sm:grid-cols-[auto_1fr] sm:items-center">
                <div ref={qrRef} className="mx-auto rounded-2xl border border-ky-border bg-white p-3">
                  <QRCodeCanvas value={link} size={512} marginSize={2} level="M" style={{ width: 160, height: 160 }} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ky-text-secondary">Your WhatsApp link</p>
                  <p className="mt-2 break-all rounded-ky-md bg-ky-bg-surface-sunken px-3 py-2.5 font-mono text-xs text-ky-text">{link}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button size="sm" onClick={copy}>
                      {copied ? <Check aria-hidden /> : <Copy aria-hidden />} {copied ? "Copied" : "Copy link"}
                    </Button>
                    <Button size="sm" variant="secondary" onClick={download}><Download aria-hidden /> QR code</Button>
                    <Button size="sm" variant="secondary" onClick={share}><Share2 aria-hidden /> Share</Button>
                    <Button asChild size="sm" variant="ghost">
                      <a href={link} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden /> Test</a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Phone preview */}
      <div className="flex justify-center lg:sticky lg:top-24 lg:self-start">
        <div className="w-full max-w-[340px] rounded-[40px] border-[10px] border-ky-bg-sidebar bg-ky-bg-sidebar shadow-ky-xl">
          <div className="overflow-hidden rounded-[30px] bg-[#efeae2] dark:bg-[#0b141a]">
            <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white dark:bg-[#202c33]">
              <span className="flex size-9 items-center justify-center rounded-full bg-white/20"><FaWhatsapp className="size-5" aria-hidden /></span>
              <span>
                <span className="block text-sm font-semibold">{preview.business}</span>
                <span className="block text-[11px] text-white/80">{preview.status}</span>
              </span>
            </div>
            <div className="flex min-h-[300px] flex-col justify-end p-4">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={message ? "msg" : "empty"}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className={message ? "ml-auto max-w-[85%] whitespace-pre-wrap break-words rounded-xl rounded-br-sm bg-[#d9fdd3] px-3 py-2 text-sm text-[#111b21] shadow-sm dark:bg-[#005c4b] dark:text-white" : "mx-auto rounded-lg bg-white/70 px-3 py-1.5 text-xs text-slate-500 dark:bg-white/10 dark:text-slate-300"}
                >
                  {message || preview.empty}
                  {message && <CheckCheck className="ml-1 inline size-3.5 text-[#53bdeb]" aria-hidden />}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-2 bg-[#f0f2f5] px-3 py-2.5 dark:bg-[#202c33]">
              <span className="flex-1 rounded-full bg-white px-4 py-2 text-xs text-slate-400 dark:bg-[#2a3942]">Type a message</span>
              <span className="flex size-9 items-center justify-center rounded-full bg-[#00a884] text-white"><FaWhatsapp className="size-4" aria-hidden /></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
