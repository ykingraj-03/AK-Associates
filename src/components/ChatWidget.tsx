"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { budgetOptions, needOptions, enquirySchema } from "@/lib/enquiry";

type Step = "need" | "location" | "budget" | "message" | "contact" | "sending" | "done" | "error";

type Answers = {
  need?: string;
  location?: string;
  budget?: string;
  message?: string;
  name?: string;
  phone?: string;
  email?: string;
};

type Turnstile = {
  render: (el: HTMLElement, opts: { sitekey: string; callback: (t: string) => void }) => void;
};

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
// Static client demo (GitHub Pages) has no /api/enquiry: walk the whole flow, send nothing.
const IS_DEMO = process.env.NEXT_PUBLIC_DEMO === "true";

// Guided enquiry chatbot: fixed questions, no AI. Collects need, location,
// budget, optional note, and name plus phone or email, then posts to /api/enquiry.
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("need");
  const [answers, setAnswers] = useState<Answers>({});
  const [text, setText] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [token, setToken] = useState("");
  const [formError, setFormError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const tsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [step, open]);

  // Load Cloudflare Turnstile only when the contact step is reached and a key exists.
  useEffect(() => {
    if (!SITE_KEY || step !== "contact" || !tsRef.current) return;
    const render = () => {
      const ts = (window as unknown as { turnstile?: Turnstile }).turnstile;
      if (ts && tsRef.current && !tsRef.current.hasChildNodes()) {
        ts.render(tsRef.current, { sitekey: SITE_KEY, callback: setToken });
      }
    };
    if ((window as unknown as { turnstile?: Turnstile }).turnstile) return render();
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = render;
    document.head.appendChild(s);
  }, [step]);

  function choose(key: "need" | "budget", value: string, next: Step) {
    setAnswers((a) => ({ ...a, [key]: value }));
    setStep(next);
  }

  function submitText(key: "location" | "message", next: Step, required: boolean) {
    const value = text.trim();
    if (required && value.length < 2) return;
    setAnswers((a) => ({ ...a, [key]: value }));
    setText("");
    setStep(next);
  }

  async function submitContact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");
    const form = new FormData(e.currentTarget);
    const payload = {
      ...answers,
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      consent,
      website,
      turnstileToken: token,
    };
    const check = enquirySchema.safeParse(payload);
    if (!check.success) {
      setFormError(check.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    if (SITE_KEY && !token) {
      setFormError("Please complete the verification.");
      return;
    }
    setStep("sending");
    if (IS_DEMO) {
      setStep("done");
      return;
    }
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(check.data),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) setStep("done");
      else {
        setFormError(data.error ?? "Something went wrong.");
        setStep("error");
      }
    } catch {
      setFormError("Network error. Please try again.");
      setStep("error");
    }
  }

  function reset() {
    setAnswers({});
    setText("");
    setConsent(false);
    setFormError("");
    setStep("need");
  }

  const bubble = "max-w-[85%] rounded-sm bg-paper-2 px-4 py-3 text-sm leading-6";
  const reply = "ml-auto max-w-[85%] rounded-sm bg-royal px-4 py-3 text-sm leading-6 text-paper";
  const chip =
    "border border-line px-3 py-2 text-left text-sm transition-colors hover:border-royal hover:bg-paper";

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <section
          aria-label="Enquiry chat"
          className="flex h-[min(34rem,80vh)] w-[min(24rem,calc(100vw-2.5rem))] flex-col border border-line bg-paper shadow-xl"
        >
          <header className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <p className="font-serif text-lg leading-none">Start an enquiry</p>
              <p className="mt-1 text-xs text-ink-soft">We usually reply within a working day</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="px-2 text-xl leading-none">
              ×
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <p className={bubble}>Hello. What are you looking to build?</p>
            {answers.need ? <p className={reply}>{answers.need}</p> : null}
            {answers.need ? <p className={bubble}>Where is the project located?</p> : null}
            {answers.location ? <p className={reply}>{answers.location}</p> : null}
            {answers.location ? <p className={bubble}>What budget range do you have in mind?</p> : null}
            {answers.budget ? <p className={reply}>{answers.budget}</p> : null}
            {answers.budget ? <p className={bubble}>Anything else we should know? You can skip this.</p> : null}
            {(step === "contact" || step === "sending" || step === "error" || step === "done") && answers.message !== undefined ? (
              <>
                {answers.message ? <p className={reply}>{answers.message}</p> : null}
                <p className={bubble}>Last step: how can we reach you?</p>
              </>
            ) : null}
            {step === "done" ? (
              <p className={bubble}>
                {IS_DEMO
                  ? "Demo only: this enquiry was not sent. On the live site it goes straight to the studio."
                  : "Thank you. Your enquiry has been sent and we will contact you soon."}
              </p>
            ) : null}
          </div>

          <div className="border-t border-line p-3">
            {step === "need" ? (
              <div className="flex flex-wrap gap-2">
                {needOptions.map((o) => (
                  <button key={o} type="button" className={chip} onClick={() => choose("need", o, "location")}>
                    {o}
                  </button>
                ))}
              </div>
            ) : null}

            {step === "location" || step === "message" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step === "location") submitText("location", "budget", true);
                  else submitText("message", "contact", false);
                }}
                className="flex gap-2"
              >
                <label className="sr-only" htmlFor="chat-input">
                  {step === "location" ? "Project location" : "Additional details"}
                </label>
                <input
                  id="chat-input"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={step === "location" ? 120 : 1000}
                  placeholder={step === "location" ? "City or area" : "Optional note"}
                  className="min-w-0 flex-1 border border-line bg-transparent px-3 py-2 text-sm"
                  autoFocus
                />
                <button type="submit" className="bg-royal px-4 text-sm text-paper">
                  {step === "message" && !text.trim() ? "Skip" : "Send"}
                </button>
              </form>
            ) : null}

            {step === "budget" ? (
              <div className="flex flex-wrap gap-2">
                {budgetOptions.map((o) => (
                  <button key={o} type="button" className={chip} onClick={() => choose("budget", o, "message")}>
                    {o}
                  </button>
                ))}
              </div>
            ) : null}

            {step === "contact" || step === "error" || step === "sending" ? (
              <form onSubmit={submitContact} className="space-y-2" noValidate>
                <input name="name" placeholder="Your name" autoComplete="name" required className="w-full border border-line bg-transparent px-3 py-2 text-sm" />
                <input name="phone" type="tel" placeholder="Phone (or email below)" autoComplete="tel" className="w-full border border-line bg-transparent px-3 py-2 text-sm" />
                <input name="email" type="email" placeholder="Email (or phone above)" autoComplete="email" className="w-full border border-line bg-transparent px-3 py-2 text-sm" />
                {/* Honeypot: hidden from people and assistive tech */}
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  name="website"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />
                <label className="flex items-start gap-2 text-xs text-ink-soft">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
                  <span>
                    I agree to be contacted about my enquiry and to the{" "}
                    <Link href="/privacy" className="underline">privacy policy</Link>.
                  </span>
                </label>
                {SITE_KEY ? <div ref={tsRef} /> : null}
                {formError ? <p role="alert" className="text-xs text-red-700">{formError}</p> : null}
                <button type="submit" disabled={step === "sending"} className="w-full bg-royal py-2.5 text-sm text-paper disabled:opacity-60">
                  {step === "sending" ? "Sending…" : "Send enquiry"}
                </button>
              </form>
            ) : null}

            {step === "done" ? (
              <button type="button" onClick={reset} className="w-full border border-line py-2.5 text-sm">
                Start another enquiry
              </button>
            ) : null}
          </div>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="bg-royal px-5 py-3 text-sm tracking-wide text-paper shadow-lg transition-transform hover:-translate-y-0.5"
        >
          Start an enquiry
        </button>
      )}
    </div>
  );
}
