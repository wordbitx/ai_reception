"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";

/* ------------------------------------------------------------------ */
/* BookingBee.ai clone — content is BookingBee's real site copy,      */
/* fetched 2 Dec 2026. Fonts: Poppins (display) + Inter (body) are   */
/* the closest free equivalents to Gilroy + Gotham (commercial).      */
/* Images: Pexels stand-ins — BookingBee's CDN images are not used.   */
/* ------------------------------------------------------------------ */

const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase ${
        dark
          ? "bg-white/10 text-gold border border-gold/40"
          : "bg-violet-soft text-violet border border-line"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
      {children}
    </span>
  );
}

/* Simple bee mark drawn in SVG — not BookingBee's mascot image. */
function BeeMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* wings — behind the body, high and to the sides */}
      <ellipse cx="15" cy="13" rx="9" ry="6" fill="#fff" opacity="0.9" transform="rotate(-30 15 13)" />
      <ellipse cx="49" cy="13" rx="9" ry="6" fill="#fff" opacity="0.9" transform="rotate(30 49 13)" />
      {/* antennae */}
      <path d="M25 22 Q21 12 16 9" stroke="#190041" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M39 22 Q43 12 48 9" stroke="#190041" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="16" cy="9" r="2.6" fill="#190041" />
      <circle cx="48" cy="9" r="2.6" fill="#190041" />
      {/* body — clean yellow face on top, one stripe at the bottom */}
      <ellipse cx="32" cy="40" rx="19" ry="16" fill="#FFC300" />
      <path d="M14 48 L50 48 L50 52 Q41 56 32 56 Q23 56 14 52 Z" fill="#190041" />
      {/* eyes + smile on clean yellow */}
      <ellipse cx="25" cy="35" rx="4.2" ry="5" fill="#fff" />
      <ellipse cx="39" cy="35" rx="4.2" ry="5" fill="#fff" />
      <circle cx="26" cy="36" r="2.1" fill="#190041" />
      <circle cx="38" cy="36" r="2.1" fill="#190041" />
      <path d="M27 43 Q32 46.5 37 43" stroke="#190041" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* Animated counter — counts up to BookingBee's real published numbers. */
function Counter({
  to,
  format,
  suffix = "",
}: {
  to: number;
  format: (n: number) => string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {format(val)}
      {suffix}
    </span>
  );
}

/* ------------------------------- data ------------------------------ */

const SOLUTIONS = [
  { name: "AI Receptionist for Salons", desc: "Let AI handle your salon's bookings, so you can focus on delivering a great client experience" },
  { name: "AI Receptionist for Nail Salons", desc: "Automate bookings, manage schedules, and keep clients coming back, powered by AI" },
  { name: "AI Receptionist for Hair Salons", desc: "Streamline hair appointments with AI that handles client scheduling, client coordination, and cancellations effortlessly" },
  { name: "AI Receptionist for Med Spas", desc: "Run your med spa efficiently with AI-powered scheduling, client reminders, and no-show reduction" },
  { name: "AI Receptionist for Spas", desc: "Offer a seamless guest journey from booking to check-in driven by intelligent AI" },
  { name: "AI Receptionist for Barbers", desc: "Eliminate wait times and walk-ins with a barbershop scheduler that automates everything via AI" },
];

/* Hero rotation (live site): the pill + the chair on the right cycle together
   through the 5 categories every ~3.9s; the pill text changes first, the chair
   crossfades ~0.5s later. Pill texts are BookingBee's exact rotating labels. */
const HERO_CATEGORIES = [
  { pill: "AI Receptionist for Beauty Salons", label: "Salon", img: px(3993308, 800) },
  { pill: "AI Receptionist for Spa", label: "Spa", img: px(3865793, 800) },
  { pill: "AI Receptionist for Nail Spa", label: "Nails", img: px(3997377, 800) },
  { pill: "AI Receptionist for Med Spa", label: "Med Spa", img: px(3985329, 800) },
  { pill: "AI Receptionist for Barbershop", label: "Barber", img: px(1813272, 800) },
];

const CHANNELS = [
  { title: "AI Voice Receptionist", tag: "Voice", text: "Answers every call, books appointments and handles FAQs naturally.", img: px(10028673, 900) },
  { title: "Website AI Chatbot", tag: "Website chat", text: "Converts website visitors into booked appointments, 24/7.", img: px(3993320, 900) },
  { title: "Social Media Automation", tag: "Instagram DM", text: "Replies to Instagram, Facebook and WhatsApp DMs and turns followers into booked clients.", img: px(20046793, 900) },
  { title: "SMS Texting", tag: "SMS", text: "Books, reschedules and answers questions over SMS like a front desk.", img: px(7262996, 900) },
  { title: "Email Notifications", tag: "Email", text: "Branded confirmations, reminders and thank-you notes land in every inbox automatically.", img: px(3993308, 900) },
  { title: "Smart Reminders", tag: "Reminders", text: "Automated SMS and email nudges that keep chairs full and no-shows low.", img: px(3997377, 900) },
  { title: "Client Win-Back", tag: "Win-back", text: "Reaches out to lapsed clients and turns empty slots into rebookings.", img: px(1319461, 900) },
  { title: "Calendar Sync", tag: "Calendar Sync", text: "Every booking lands straight in your salon software — no double entry.", img: px(7697398, 900) },
];

const HANDLES = [
  { title: "After-hours & overflow", text: "Closed, slammed, or on a lunch break. Bee picks up. Every call that used to hit voicemail becomes a booking." },
  { title: "Multi-location", text: "One AI front desk across every location — every call answered the same way, wherever your clients ring." },
  { title: "Multi-language & custom voices", text: "The AI speaks your clients' language, in a voice that sounds like your salon." },
  { title: "Call summaries & transcripts", text: "Every call ends with a clear summary, so your team always knows what was booked and what was asked." },
];

const TESTIMONIALS = [
  { name: "Marcia", role: "Owner, Beneath the Surface Spa", quote: "Since BookingBee started answering, no call goes to voicemail, even during a full book of blowouts.", stat: "38%", statLabel: "Fewer missed calls in the first 60 days", img: px(774909, 700), wide: true },
  { name: "Daniel", role: "Owner, Beauty Lounge", quote: "Every enquiry gets answered so our blow-dry bar never misses a booking, even on the busiest Saturdays.", stat: "41%", statLabel: "More bookings from after-hours calls", img: px(2379004, 700), wide: false },
  { name: "Scott Dacon", role: "Owner, Spa Gregories", quote: "The AI knows our menu and books the right therapist, so the front desk can stay on the floor with guests.", stat: "30%", statLabel: "Less time spent on the phone each week", img: px(3777946, 700), wide: false },
  { name: "Dominique", role: "Owner, Aura Hair Co", quote: "Clients start on Instagram and finish by phone without repeating themselves. That used to be chaos.", stat: "2x", statLabel: "Faster time to a confirmed appointment", img: px(1239291, 700), wide: false },
  { name: "Antonio Prieto", role: "Owner, Antonio Prieto Salon", quote: "We never send a caller to voicemail anymore. BookingBee is basically another receptionist on the team.", stat: "24/7", statLabel: "Coverage without adding payroll", img: px(1043474, 700), wide: false },
];

const INTEGRATIONS = ["Meevo", "Phorest", "Mindbody", "Square", "Setmore", "BookMe Beauty", "Booker"];

const STEPS = [
  {
    n: "01", title: "Book a demo", pill: "Book a demo",
    heading: "Book a demo",
    text: "See how BookingBee handles a real call for your salon's services.",
    bullets: ["A live call using your own service menu", "Tailored to salons, spas, med spas or barbershops", "Pricing and plan fit, answered on the spot"],
  },
  {
    n: "02", title: "Quick setup", pill: "Quick setup",
    heading: "Quick setup",
    text: "We connect your existing phone number and your service menu — no new hardware, no new number.",
    bullets: ["Keep the salon number your clients already know", "Your services and prices, loaded in", "Your tone and greeting, matched to your brand"],
  },
  {
    n: "03", title: "Go live", pill: "Go live",
    heading: "Go live",
    text: "Your AI receptionist starts answering every call and booking appointments — day and night.",
    bullets: ["Every call answered, even after closing", "Appointments booked straight into your calendar", "Clients confirmed by SMS and email"],
  },
  {
    n: "04", title: "Monitor & refine", pill: "Monitor & refine",
    heading: "Monitor & refine",
    text: "Review call summaries and bookings, and fine-tune how the AI talks to your clients.",
    bullets: ["Call summaries and transcripts, ready to review", "Missed-call and booking reports at a glance", "Tone and responses, adjusted to fit your salon"],
  },
];

/* FAQ — BookingBee's live FAQ, exact questions + full answers (fetched live). */
const FAQS = [
  { q: "Will it sound like a real person or a robot?", a: "BookingBee uses natural conversational AI, not a rigid phone tree — so conversations flow just like they would with a real front-desk receptionist. It picks up on context, handles multiple questions in one call, and adjusts its tone naturally. Most clients don't even realize they're speaking to AI. Curious? Listen to the live call demo above and judge for yourself today." },
  { q: "What is an AI receptionist for Beauty Salons?", a: "An AI receptionist for beauty salons is a virtual front desk that answers your salon's calls, texts and website chats around the clock. BookingBee books, reschedules and cancels appointments, answers common questions about services, pricing and availability, and hands off to your team whenever a human touch is needed." },
  { q: "How to Choose the Right AI Receptionist for Beauty Salons?", a: "Look for natural-sounding conversations, a direct connection to your booking software, support for calls, texts and web chat, clear call summaries, and a setup your team can manage without IT help. BookingBee was built for salons, spas, med spas and barbershops with exactly those needs in mind." },
  { q: "How does an AI Receptionist for Beauty Salons help manage client calls and appointments?", a: "It picks up every call instantly, even when your team is with clients or the salon is closed. It checks availability, books or moves appointments, confirms the details with the client, and logs a summary of every conversation so nothing slips through the cracks." },
  { q: "Do I need to change my salon's phone number to use this system?", a: "No. You keep your existing salon phone number. Calls are simply forwarded to BookingBee whenever you want it to answer, whether that's after hours, during busy periods or all day." },
];

/* ------------------------------ header ----------------------------- */

function Header() {
  const [open, setOpen] = useState(false);
  const [solOpen, setSolOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-full border border-white/15 bg-ink-deep/85 px-4 py-2.5 shadow-pill backdrop-blur-md sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5">
            <BeeMark className="h-9 w-9" />
            <span className="font-display text-[20px] font-bold tracking-tight text-white">
              Booking<span className="text-gold">Bee</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-[14px] font-medium text-white/85 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setSolOpen(true)}
              onMouseLeave={() => setSolOpen(false)}
            >
              <button className="flex items-center gap-1.5 py-2 hover:text-white" aria-expanded={solOpen}>
                Solutions
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              {solOpen && (
                <div className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
                    {SOLUTIONS.map((s) => (
                      <a key={s.name} href="#channels" className="block border-b border-line px-5 py-3.5 last:border-0 hover:bg-violet-soft">
                        <span className="block font-display text-[14px] font-semibold text-ink">{s.name}</span>
                        <span className="mt-0.5 block text-[12.5px] leading-snug text-muted">{s.desc}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <a href="#integrations" className="hover:text-white">Integrations</a>
            <a href="#story" className="hover:text-white">Our Story</a>
            <a href="#demo" className="hover:text-white">Pricing</a>
            <div
              className="relative"
              onMouseEnter={() => setResOpen(true)}
              onMouseLeave={() => setResOpen(false)}
            >
              <button className="flex items-center gap-1.5 py-2 hover:text-white" aria-expanded={resOpen}>
                Resources
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              {resOpen && (
                <div className="absolute left-1/2 top-full w-52 -translate-x-1/2 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
                    {[["Case Study", "#story"], ["Blog", "#faq"], ["Contact Us", "#demo"]].map(([l, h]) => (
                      <a key={l} href={h} className="block border-b border-line px-5 py-3 font-display text-[14px] font-semibold text-ink last:border-0 hover:bg-violet-soft">{l}</a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#demo"
              className="hidden rounded-full bg-gold px-5 py-2.5 font-display text-[14px] font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:bg-gold-bright sm:block"
            >
              Schedule a demo
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
        {open && (
          <nav className="mt-3 max-h-[70vh] overflow-y-auto rounded-3xl bg-white px-5 py-4 text-ink lg:hidden">
            <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">Solutions</p>
            {SOLUTIONS.map((s) => (
              <a key={s.name} href="#channels" onClick={() => setOpen(false)} className="block border-b border-line py-2.5 font-display text-[15px] font-semibold">{s.name}</a>
            ))}
            {[["Integrations", "#integrations"], ["Our Story", "#story"], ["Pricing", "#demo"], ["Case Study", "#story"], ["Blog", "#faq"], ["Contact Us", "#demo"]].map(([l, h]) => (
              <a key={l} href={h} onClick={() => setOpen(false)} className="block border-b border-line py-2.5 font-display text-[15px] font-semibold last:border-0">{l}</a>
            ))}
            <a href="#demo" onClick={() => setOpen(false)} className="mt-4 block rounded-full bg-gold py-3 text-center font-display text-[15px] font-semibold text-ink">Schedule a demo</a>
          </nav>
        )}
      </div>
    </header>
  );
}

/* ------------------------------- hero ------------------------------ */

function Hero() {
  /* Live hero rotation: the pill + the chair cycle together through the 5
     categories every ~3.9s; the pill text changes first, the chair follows
     ~0.5s later. Observed on bookingbee.ai (rotation timeline). */
  const [idx, setIdx] = useState(0);
  const [chairIdx, setChairIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % HERO_CATEGORIES.length), 3900);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setChairIdx(idx), 500);
    return () => clearTimeout(t);
  }, [idx]);
  const cat = HERO_CATEGORIES[idx];
  const chair = HERO_CATEGORIES[chairIdx];
  return (
    <section id="top" className="relative overflow-hidden bg-ink-deep pt-28 pb-8 sm:pt-32">
      {/* soft violet glow + arch silhouettes (live hero has warm-lit arches) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet/40 blur-[120px]" />
        <div className="absolute bottom-0 left-[6%] hidden h-72 w-40 rounded-t-full border border-violet/25 bg-violet/10 md:block" />
        <div className="absolute bottom-0 left-[calc(6%+2.5rem)] hidden h-64 w-1 rounded-full bg-gradient-to-b from-gold/60 via-gold/20 to-transparent blur-[1px] md:block" />
        <div className="absolute bottom-0 right-[6%] hidden h-72 w-40 rounded-t-full border border-violet/25 bg-violet/10 md:block" />
        <div className="absolute bottom-0 right-[calc(6%+2.5rem)] hidden h-64 w-1 rounded-full bg-gradient-to-b from-gold/60 via-gold/20 to-transparent blur-[1px] md:block" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 text-center">
        {/* Rotating pill — live site cycles "AI RECEPTIONIST FOR [category]".
            H1 / subtext / button below are STATIC on the live site (no entrance
            animation) — only the pill + chair move. */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#EFE7FF]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-gold animate-pulse-dot" />
            <AnimatePresence mode="wait">
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                {cat.pill}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-[40px] font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-[56px] lg:text-[64px]">
          AI Receptionist for <br className="hidden sm:block" />
          <span className="text-[#FF8080]">Beauty Salons</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/75 sm:text-[18px]">
          Whether you run a salon, spa, med spa, or barbershop, it never misses a client call and keeps your bookings flowing smoothly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#getting-started" className="rounded-[14px] bg-gold-bright px-7 py-3.5 font-display text-[16px] font-semibold text-ink shadow-lift transition hover:-translate-y-0.5 hover:bg-gold">
            Book a Demo
          </a>
        </div>

        {/* Hero scene — bee at desk (left), live waveform (center), rotating
            chair on a platform (right). One chair at a time, cycling with the
            pill above — the live hero's signature motion. */}
        <div className="relative mx-auto mt-8 h-[300px] max-w-5xl sm:h-[360px]">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-violet/25 to-transparent" />
          {/* bee at desk — left */}
          <div className="absolute bottom-0 left-0 flex flex-col items-center sm:left-6">
            <BeeMark className="h-28 w-28 drop-shadow-[0_10px_24px_rgba(255,195,0,0.3)] sm:h-44 sm:w-44" />
            <div className="mt-1 h-16 w-48 overflow-hidden rounded-t-[28px] bg-white shadow-lift sm:h-20 sm:w-64">
              <div className="h-1.5 w-full bg-violet/60" />
            </div>
          </div>
          {/* live waveform — center (hero2-bar: 1.2s ease-in-out infinite) */}
          <div className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden="true">
            <div className="flex h-20 items-center gap-[3px]">
              {[28, 44, 24, 52, 34, 58, 40, 62, 32, 50, 26, 56, 36, 60, 42, 54, 30, 48, 24, 40, 28].map((h, i) => (
                <span
                  key={i}
                  className="w-[3px] rounded-full bg-violet-300/80 animate-wave-bar"
                  style={{ height: h, animationDelay: `${-(i % 7) * 0.17}s` }}
                />
              ))}
            </div>
          </div>
          {/* rotating chair on platform — right */}
          <div className="absolute bottom-0 right-0 flex flex-col items-center sm:right-6">
            <div className="relative h-[210px] w-[200px] sm:h-[280px] sm:w-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={chairIdx}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={chair.img}
                    alt={`${chair.label} — BookingBee AI receptionist`}
                    fill
                    sizes="280px"
                    className="rounded-[20px] object-contain drop-shadow-2xl"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-2 h-9 w-48 rounded-[50%] bg-white shadow-lift ring-4 ring-gold/70 sm:w-64" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ stats ------------------------------ */

function Stats() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">
            The <span className="text-violet">AI Receptionist</span><br className="hidden sm:block" /> Behind High-Performing Beauty Businesses
          </h2>
          <p className="mt-4 text-[16px] text-muted">Every conversation becomes revenue. See the impact live, right now.</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <p className="flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
            <span className="h-2 w-2 rounded-full bg-gold animate-pulse-dot" />
            Last 12 months across the U.S.
          </p>
          <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-6 sm:py-2">
              <p className="font-display text-[40px] font-bold leading-none text-violet">
                $<Counter to={1.5} format={(n) => n.toFixed(1)} />M
              </p>
              <p className="mt-2 text-[14px] text-muted">ROI for Salon &amp; Spa</p>
            </div>
            <div className="py-6 sm:py-2">
              <p className="font-display text-[40px] font-bold leading-none text-ink">
                <Counter to={135994} format={(n) => Math.round(n).toLocaleString("en-US")} />+
              </p>
              <p className="mt-2 text-[14px] text-muted">Minutes Communicated</p>
            </div>
            <div className="py-6 sm:py-2">
              <p className="font-display text-[40px] font-bold leading-none text-ink">
                <Counter to={67293} format={(n) => Math.round(n).toLocaleString("en-US")} />+
              </p>
              <p className="mt-2 text-[14px] text-muted">Calls Handled</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="mt-12">
          <p className="text-[13px] font-medium text-muted">Trusted by Beauty &amp; Wellness industry</p>
          <div className="mt-6 flex flex-wrap items-start justify-center gap-x-10 gap-y-4">
            {[
              ["Spa Gregorie's", "Newport Beach, CA"],
              ["Salon D", "Dallas, TX"],
              ["Beauty Lounge Salon", "Tampa, FL"],
              ["Salon Sora", "Boca Raton, FL"],
              ["Riudi Salon", "Miami, FL"],
              ["Aura Hair Co", "Boca Raton, FL"],
              ["Innovate Salon Academy", "New Jersey"],
              ["Beneath The Surface Spa", "New Jersey"],
              ["Onur Salon", "New York, NY"],
              ["Salon Michelle", "Seattle, WA"],
            ].map(([name, city]) => (
              <span key={name} className="text-center">
                <span className="block font-display text-[16px] font-semibold text-ink">{name}</span>
                <span className="mt-0.5 block text-[12px] text-muted">{city}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------- meet Tyani ---------------------------- */

function Waveform() {
  const bars = [10, 18, 26, 14, 30, 20, 34, 16, 24, 12, 28, 18, 32, 14, 22, 10];
  return (
    <div className="flex h-8 items-center gap-1" aria-hidden="true">
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-1 rounded-full bg-gold animate-wave-bar"
          style={{ height: h, animationDelay: `${-(i % 7) * 0.17}s` }}
        />
      ))}
    </div>
  );
}

function MeetTyani() {
  const [tab, setTab] = useState<"voice" | "chat">("voice");
  return (
    <section id="voice-chat" className="bg-ink-mid py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <Reveal>
          <Eyebrow dark>Live Demo · Try It Now</Eyebrow>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-white sm:text-[48px]">
            The AI front desk for <span className="text-gold">voice and chat</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/70">
            Human-sounding agents that answer every call and every website chat, book appointments, and never put a client on hold.
          </p>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          {/* Meet Tyani card */}
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-gold/30 bg-gradient-to-b from-violet-dark/60 to-ink-deep p-6 text-left shadow-lift">
              <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full bg-violet/30">
                <BeeMark className="h-36 w-36 drop-shadow-[0_10px_24px_rgba(255,195,0,0.35)]" />
              </div>
              <div className="absolute right-6 top-24 max-w-[190px] rounded-2xl rounded-br-sm bg-gold px-3.5 py-2.5 text-[13px] font-semibold leading-snug text-ink shadow-card">
                Hi! How can I help you today?
              </div>
              <div className="mt-auto pt-8 text-center">
                <h3 className="font-display text-[26px] font-semibold text-white">Meet Tyani</h3>
                <p className="mt-1 text-[14px] text-white/65">Your AI receptionist for beauty &amp; wellness</p>
                <p className="mx-auto mt-3 max-w-[300px] text-[13px] leading-relaxed text-white/75">Hi! I&apos;m Danielle, BookingBee&apos;s AI receptionist. Message me like a client would and see how I reply.</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {["Every call answered", "Books appointments", "Never on hold"].map((c) => (
                    <span key={c} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[12px] font-medium text-white/85">
                      <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-gold" />{c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          {/* Voice / Chat panel */}
          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-violet p-1.5 text-left shadow-lift">
              <div className="flex items-center justify-center gap-2 pt-3">
                <div className="flex rounded-full border border-white/30 bg-white/10 p-1">
                  {(["voice", "chat"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold capitalize transition ${
                        tab === t ? "bg-white text-ink" : "text-white/80 hover:text-white"
                      }`}
                    >
                      {t === "voice" ? (
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3Zm5 8a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V20h2v-3.08A7 7 0 0 0 19 10h-2Z" /></svg>
                      ) : (
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4V5a2 2 0 0 1 2-2Z" /></svg>
                      )}
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex flex-1 flex-col rounded-[22px] bg-ink-deep/90 p-5">
                <AnimatePresence mode="wait">
                  {tab === "voice" ? (
                    <motion.div
                      key="voice"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35 }}
                      className="flex flex-1 flex-col"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold"><BeeMark className="h-8 w-8" /></span>
                        <div>
                          <p className="font-display text-[15px] font-semibold text-white">Tyani is on the line</p>
                          <p className="flex items-center gap-1.5 text-[12px] text-white/60">
                            <span className="h-2 w-2 rounded-full bg-gold animate-pulse-dot" /> Live now · answering calls
                          </p>
                        </div>
                        <span className="ml-auto rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-white/80">00:42</span>
                      </div>
                      <div className="mt-6 flex items-center justify-center rounded-2xl bg-white/5 py-5"><Waveform /></div>
                      <div className="mt-5 space-y-3 text-[13.5px] leading-relaxed">
                        <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2.5 text-white/85">“Hi, I&apos;d like to book a balayage for Saturday morning.”</p>
                        <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-gold px-3.5 py-2.5 font-medium text-ink">“Of course! Saturday at 10:30 with Sarah is open — shall I book that for you?”</p>
                        <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2.5 text-white/85">“Perfect, yes please.”</p>
                      </div>
                      <p className="mt-auto pt-5 text-center text-[12px] text-white/50">Tyani books straight into your salon calendar — no hold music, no voicemail.</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="chat"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35 }}
                      className="flex flex-1 flex-col"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet"><BeeMark className="h-8 w-8" /></span>
                        <div>
                          <p className="font-display text-[15px] font-semibold text-white">BookingBee chat</p>
                          <p className="flex items-center gap-1.5 text-[12px] text-white/60">
                            <span className="h-2 w-2 rounded-full bg-gold animate-pulse-dot" /> Online · replies instantly
                          </p>
                        </div>
                      </div>
                      <div className="mt-5 space-y-3 text-[13.5px] leading-relaxed">
                        <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2.5 text-white/85">Do you have any openings for a manicure today?</p>
                        <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-violet px-3.5 py-2.5 text-white">Yes — we have 3:00 PM and 4:30 PM today. Which works best for you?</p>
                        <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2.5 text-white/85">3:00 PM works!</p>
                        <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-violet px-3.5 py-2.5 text-white">Booked! You&apos;re all set for 3:00 PM. A reminder will be sent an hour before. 💛</p>
                      </div>
                      <p className="mt-auto pt-5 text-center text-[12px] text-white/50">Website chat converts visitors into booked appointments, 24/7.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- channels carousel ----------------------- */

function Channels() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const scrollBy = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(640, el.clientWidth * 0.8), behavior: "smooth" });
  };
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };
  return (
    <section id="channels" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>What BookingBee Does</Eyebrow>
              <h2 className="mt-4 max-w-xl font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">
                One AI front desk,<br />every channel your clients use
              </h2>
            </div>
            <div className="flex gap-2">
              <button aria-label="Previous features" onClick={() => scrollBy(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:bg-violet-soft">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button aria-label="Next features" onClick={() => scrollBy(1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-violet text-white shadow-sm transition hover:bg-violet-dark">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.1} className="mt-10">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
        >
          {CHANNELS.map((c, i) => (
            <article key={c.title} className="group w-[300px] shrink-0 snap-start overflow-hidden rounded-[20px] border border-line bg-violet-pale shadow-card transition hover:-translate-y-1.5 hover:shadow-lift sm:w-[340px]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image src={c.img} alt={c.tag} fill sizes="340px" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-violet">{c.tag}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet font-display text-[12px] font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-[19px] font-semibold text-ink">{c.title}</h3>
                </div>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-body/85">{c.text}</p>
                <a href="#demo" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-violet">
                  Learn more
                  <svg className="h-4 w-4 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-6 max-w-6xl px-5">
          <div className="h-1.5 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-violet transition-all duration-300" style={{ width: `${12 + progress * 88}%` }} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------- what it handles ----------------------- */

function Handles() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-violet-soft/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <Eyebrow>What BookingBee Handles</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">
            Built to handle the whole front desk.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">
            Not just bookings. Everything your front desk juggles between clients: late-night calls, second locations, languages, and the questions nobody writes down.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal className="space-y-3">
            {HANDLES.map((h, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={h.title}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen ? "border-violet bg-violet shadow-lift" : "border-line bg-white"
                  }`}
                >
                  <button
                    onClick={() => setOpen(i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left"
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${isOpen ? "bg-white/15 text-gold" : "bg-violet-soft text-violet"}`}>
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-4.6-7-10a7 7 0 0 1 14 0c0 5.4-7 10-7 10Z" /><circle cx="12" cy="11" r="2.5" /></svg>
                    </span>
                    <span className={`flex-1 font-display text-[16px] font-semibold ${isOpen ? "text-white" : "text-ink"}`}>{h.title}</span>
                    <span className={`font-display text-[20px] leading-none ${isOpen ? "text-gold" : "text-violet"}`}>{isOpen ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                      >
                        <p className="px-5 pb-5 pl-[68px] text-[14.5px] leading-relaxed text-white/85">{h.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
          {/* dashboard mock */}
          <Reveal delay={0.1} className="pb-8">
            <div className="relative">
              <div className="rounded-[24px] border border-line bg-white p-5 shadow-lift">
                <div className="flex items-center justify-between">
                  <p className="font-display text-[16px] font-semibold text-ink">Business Hours</p>
                  <span className="rounded-full bg-violet-soft px-3 py-1 text-[12px] font-semibold text-violet">Eastern Time (ET)</span>
                </div>
                <div className="mt-4 space-y-2 text-[13.5px]">
                  {[["Mon – Fri", "9:00 AM – 7:00 PM"], ["Saturday", "9:00 AM – 5:00 PM"], ["Sunday", "Closed"]].map(([d, h]) => (
                    <div key={d} className="flex items-center justify-between rounded-xl bg-violet-pale px-4 py-2.5">
                      <span className="font-medium text-body">{d}</span>
                      <span className="font-semibold text-ink">{h}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl bg-ink-deep p-4 text-white">
                  <p className="flex items-center gap-2 font-display text-[14px] font-semibold">
                    <span className="h-2 w-2 rounded-full bg-gold animate-pulse-dot" /> While you were closed
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                    {[["3", "Calls answered"], ["1", "Booking made"], ["0", "Missed"]].map(([n, l]) => (
                      <div key={l} className="rounded-xl bg-white/10 py-2.5">
                        <p className="font-display text-[20px] font-bold text-gold">{n}</p>
                        <p className="text-[11px] text-white/65">{l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl border border-line bg-white px-4 py-3 shadow-lift">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold"><BeeMark className="h-7 w-7" /></span>
                <div>
                  <p className="text-[13px] font-semibold text-ink">Hannah Jensen</p>
                  <p className="text-[12px] text-muted">Booked · Sat 10:30 AM · Balayage</p>
                </div>
                <span className="ml-2 rounded-full bg-violet-soft px-2.5 py-1 text-[11px] font-semibold text-violet">Confirmed</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- testimonials -------------------------- */

function Testimonials() {
  return (
    <section id="story" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <h2 className="mx-auto max-w-3xl font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">
            How <span className="text-violet">BookingBee</span><br className="hidden sm:block" /> Transformed Beauty &amp; Wellness
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] text-muted">Real stories from Beauty industry owners who transformed their business with BookingBee</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} className={t.wide ? "md:col-span-2 lg:row-span-1" : ""}>
              <article className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[20px] shadow-card transition hover:-translate-y-1.5 hover:shadow-lift">
                <Image src={t.img} alt={`${t.name}, ${t.role}`} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/95 via-ink-deep/45 to-transparent" />
                {t.wide && (
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold shadow-lift">
                    <svg className="ml-1 h-5 w-5 text-ink" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7Z" /></svg>
                  </span>
                )}
                <div className="relative p-5 text-white">
                  <p className="text-[14px] font-semibold text-gold">{t.name}</p>
                  <p className="text-[12.5px] text-white/70">{t.role}</p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/90">“{t.quote}”</p>
                  <div className="mt-4 border-t border-white/20 pt-3">
                    <p className="font-display text-[26px] font-bold leading-none text-gold">{t.stat}</p>
                    <p className="mt-1 text-[12.5px] text-white/75">{t.statLabel}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-[12px] text-muted">Owner portraits shown are representative stock photos; names, roles, quotes and results are BookingBee&apos;s published testimonials.</p>
      </div>
    </section>
  );
}

/* --------------------------- integrations -------------------------- */

function Integrations() {
  const orbit = [
    { name: "Meevo", x: "50%", y: "2%", cls: "bg-white" },
    { name: "Phorest", x: "82%", y: "20%", cls: "bg-white" },
    { name: "Mindbody", x: "84%", y: "62%", cls: "bg-white" },
    { name: "Square", x: "62%", y: "88%", cls: "bg-white" },
    { name: "Setmore", x: "22%", y: "86%", cls: "bg-white" },
    { name: "BookMe Beauty", x: "4%", y: "58%", cls: "bg-white" },
    { name: "Booker", x: "10%", y: "18%", cls: "bg-white" },
  ];
  return (
    <section id="integrations" className="bg-white pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-10 rounded-[28px] bg-gradient-to-br from-violet-soft via-white to-mist p-8 shadow-card sm:p-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">Integrations</h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-body/85">
              Integrate BookingBee.ai with your existing apps, whether it&apos;s for payments, appointments, or social media. As long as there&apos;s an open API available, we&apos;ll take care of the integration for you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#demo" className="rounded-full bg-ink px-6 py-3 font-display text-[14px] font-semibold text-white transition hover:-translate-y-0.5">Explore all Integrations</a>
              <a href="#demo" className="rounded-full border border-violet px-6 py-3 font-display text-[14px] font-semibold text-violet transition hover:bg-violet-soft">Request yours — We&apos;ll build it →</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {INTEGRATIONS.map((n) => (
                <span key={n} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium text-body">{n}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-square max-w-[420px]">
              <div className="absolute inset-[8%] rounded-full border border-dashed border-violet/40" />
              <div className="absolute inset-[26%] rounded-full border border-dashed border-violet/25" />
              {orbit.map((o) => (
                <span
                  key={o.name}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-line px-4 py-2 font-display text-[13px] font-semibold text-ink shadow-card ${o.cls}`}
                  style={{ left: o.x, top: o.y }}
                >
                  {o.name}
                </span>
              ))}
              <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-ink shadow-lift">
                <BeeMark className="h-10 w-10" />
                <span className="mt-1 font-display text-[13px] font-bold text-white">Booking<span className="text-gold">Bee</span></span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ swipe ------------------------------ */

function Swipe() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(6, Math.min(94, ((clientX - r.left) / r.width) * 100)));
  };
  const withPoints = [
    "Appointments booked 24/7",
    "Staff focused on clients, calls handled automatically",
    "More bookings from every call",
    "Every call answered instantly",
  ];
  const withoutPoints = [
    "No one answers after closing",
    "Staff juggling phones and clients",
    "Lost bookings from missed calls",
    "Missed calls during busy hours",
  ];
  return (
    <section className="bg-ink-swipe py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <Eyebrow dark>A day at the front desk</Eyebrow>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-white sm:text-[44px]">
            Swipe to See the Difference in <span className="text-gold">Daily Salon Life</span>
          </h2>
          <p className="mt-4 text-[16px] text-white/65">See how our AI receptionist for beauty salons works</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <div
            ref={ref}
            className="relative mx-auto aspect-[16/10] max-w-4xl cursor-ew-resize touch-none select-none overflow-hidden rounded-[24px] shadow-lift sm:aspect-[16/8]"
            onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); update(e.clientX); }}
            onPointerMove={(e) => { if (dragging.current) update(e.clientX); }}
            onPointerUp={() => { dragging.current = false; }}
            onPointerCancel={() => { dragging.current = false; }}
          >
            {/* With — color base (right of handle) */}
            <div className="absolute inset-0">
              <Image src={px(3993320, 1400)} alt="Salon front desk with BookingBee — AI receptionist answering calls" fill sizes="900px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/55 via-transparent to-transparent" />
            </div>
            {/* Without — grayscale, clipped to left of handle */}
            <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
              <div className="relative h-full w-[100vw] max-w-4xl">
                <Image src={px(1813272, 1400)} alt="Salon front desk without BookingBee — phones unanswered" fill sizes="900px" className="object-cover grayscale" />
                <div className="absolute inset-0 bg-ink-deep/45" />
              </div>
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-semibold text-ink">Without BookingBee</span>
            <span className="absolute right-4 top-4 rounded-full bg-gold px-3.5 py-1.5 text-[12px] font-semibold text-ink">With BookingBee</span>
            {/* handle */}
            <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
              <div className="absolute inset-y-0 -left-px w-0.5 bg-white" />
              <button
                aria-label="Drag to compare"
                className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lift"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
              </button>
            </div>
            {/* callout chips — left = Without side, right = With side */}
            <div className="pointer-events-none absolute bottom-4 left-4 hidden max-w-[46%] space-y-2 sm:block">
              {withoutPoints.slice(0, 2).map((p) => (
                <span key={p} className="block w-fit rounded-full bg-white/90 px-3.5 py-1.5 text-[12.5px] font-medium text-ink shadow-card">{p}</span>
              ))}
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 hidden max-w-[46%] space-y-2 text-right sm:block">
              {withPoints.slice(2, 4).map((p) => (
                <span key={p} className="ml-auto block w-fit rounded-full bg-white/90 px-3.5 py-1.5 text-[12.5px] font-medium text-ink shadow-card">{p}</span>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-[13px] text-white/55">Drag to compare</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-display text-[15px] font-semibold text-white/60">Without BookingBee</p>
              <ul className="mt-3 space-y-2 text-[14px] text-white/75">
                {withoutPoints.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-pink">✕</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gold/30 bg-gold/10 p-5">
              <p className="font-display text-[15px] font-semibold text-gold">With BookingBee</p>
              <ul className="mt-3 space-y-2 text-[14px] text-white/85">
                {withPoints.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-gold">✓</span>{p}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="#demo" className="inline-block rounded-full bg-gold px-7 py-3.5 font-display text-[15px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-gold-bright">See the live difference Now</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------- getting started ----------------------- */

function Steps() {
  const [active, setActive] = useState(0);
  const [day, setDay] = useState(6);
  const step = STEPS[active];
  const days = [
    { d: 5, dow: "Mon" },
    { d: 6, dow: "Tue" },
    { d: 7, dow: "Wed" },
    { d: 8, dow: "Thu" },
    { d: 9, dow: "Fri" },
  ];
  const times = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];
  const [time, setTime] = useState("11:30 AM");
  return (
    <section id="getting-started" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <Eyebrow>Getting Started</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">
            Getting started with your phones in <span className="text-violet">4 simple steps</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] text-muted">From first demo to a fully answering front desk in days. We do the heavy lifting, you stay with your clients.</p>
        </Reveal>
        {/* step pills */}
        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-0">
            {STEPS.map((s, i) => (
              <div key={s.n} className="flex items-center">
                <button
                  onClick={() => setActive(i)}
                  aria-label={`Step ${s.n}: ${s.title}`}
                  className={`flex items-center gap-2.5 rounded-full py-2.5 pl-3 pr-5 font-display text-[14px] font-semibold transition ${
                    active === i ? "bg-violet text-white shadow-lift" : "bg-violet-pale text-ink hover:bg-violet-soft"
                  }`}
                >
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold ${active === i ? "bg-white/20 text-gold" : "bg-white text-violet"}`}>{s.n}</span>
                  {s.pill}
                </button>
                {i < STEPS.length - 1 && (
                  <span className="mx-1 hidden border-t-2 border-dotted border-violet/40 sm:block sm:w-8 lg:w-14" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </Reveal>
        {/* detail card */}
        <Reveal delay={0.15} className="mt-10">
          <div className="mx-auto grid max-w-5xl gap-8 rounded-[28px] border border-line bg-violet-pale/60 p-6 shadow-card sm:p-10 lg:grid-cols-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="text-[12px] font-bold tracking-[0.18em] text-violet">STEP {step.n}</p>
                <h3 className="mt-2 font-display text-[30px] font-semibold text-ink">{step.heading}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-body/85">{step.text}</p>
                <ul className="mt-5 space-y-2.5">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-body">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet text-[11px] font-bold text-white">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <a href="#demo" className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-display text-[14px] font-semibold text-white transition hover:-translate-y-0.5">
                  Book a demo
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-ink">→</span>
                </a>
              </motion.div>
            </AnimatePresence>
            {/* calendar mock */}
            <div className="rounded-[20px] border border-line bg-white p-5 shadow-card">
              <div className="flex items-center gap-3 border-b border-line pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold"><BeeMark className="h-8 w-8" /></span>
                <div>
                  <p className="text-[12px] font-medium text-muted">BookingBee Product Demo</p>
                  <p className="font-display text-[15px] font-semibold text-ink">Book a live demo</p>
                </div>
                <span className="ml-auto rounded-full bg-violet-soft px-3 py-1 text-[11px] font-semibold text-violet">30 min</span>
              </div>
              <p className="mt-4 font-display text-[14px] font-semibold text-ink">October 2026</p>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {days.map(({ d, dow }) => (
                  <button
                    key={d}
                    onClick={() => setDay(d)}
                    className={`rounded-xl py-2.5 text-center font-display text-[14px] font-semibold transition ${
                      day === d ? "bg-violet text-white shadow-card" : "bg-violet-pale text-ink hover:bg-violet-soft"
                    }`}
                  >
                    {dow}<br /><span className="text-[16px]">{d}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[12px] font-semibold tracking-wide text-muted uppercase">Available times</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {times.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTime(t)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                      time === t ? "bg-gold text-ink" : "bg-violet-pale text-ink hover:bg-violet-soft"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <a href="#demo" className="mt-5 block rounded-full bg-violet py-3 text-center font-display text-[14px] font-semibold text-white transition hover:bg-violet-dark">
                Confirm {days.find((x) => x.d === day)?.dow}, Oct {day} · {time}
              </a>
              <p className="mt-3 text-center text-[12px] text-muted">Web conferencing details provided upon confirmation.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------ answer every call ------------------------ */
/* Live section after the final banner: a CTA banner + 4 feature items. */

const ANSWER_FEATURES = [
  { title: "Handle high call volumes", text: "Answer every call instantly, day or night, so no client ever lands in voicemail or waits on hold." },
  { title: "Book, reschedule", text: "Book, reschedule and cancel appointments straight into your salon calendar in real time." },
  { title: "Peak hours and parking", text: "Handle pricing, hours, parking and prep questions the way your best front-desk person would." },
  { title: "Get started with AI Voice Receptionist", text: "", cta: true },
];

function AnswerEveryCall() {
  return (
    <section id="demo" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <Eyebrow>AI Voice Receptionist</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">
            Answer every call.<br />Book every client.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-muted">
            Bee picks up every ring, books appointments straight into your calendar, and answers client questions naturally — so your front desk can focus on the clients in the chair.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a href="#getting-started" className="rounded-full bg-gold-bright px-7 py-3.5 font-display text-[15px] font-semibold text-ink shadow-lift transition hover:-translate-y-0.5 hover:bg-gold">
              Book a demo
            </a>
            <a href="#voice-chat" className="rounded-full border border-violet px-7 py-3.5 font-display text-[15px] font-semibold text-violet transition hover:bg-violet-soft">
              Hear a sample call
            </a>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ANSWER_FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-[20px] border border-line bg-violet-pale/60 p-5">
                <h3 className="font-display text-[17px] font-semibold text-ink">{f.title}</h3>
                {f.text ? (
                  <p className="mt-2 text-[14px] leading-relaxed text-body/85">{f.text}</p>
                ) : (
                  <a href="#getting-started" className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-violet">
                    Book a demo
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- FAQ ------------------------------- */

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <Eyebrow>FAQs</Eyebrow>
          <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-[44px]">BookingBee FAQs</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-[340px_1fr]">
          {/* Still unsure card */}
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-[24px] bg-ink-deep p-6 text-center shadow-lift">
              <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-violet/30">
                <BeeMark className="h-24 w-24" />
              </div>
              <h3 className="mt-6 font-display text-[22px] font-semibold text-white">Still unsure? We can help!</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">Schedule a call with our team to learn how BookingBee can transform your salon.</p>
              <a href="#demo" className="mt-6 block rounded-full bg-violet py-3 font-display text-[14px] font-semibold text-white transition hover:bg-violet-dark">Talk to our team</a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="space-y-3">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className={`overflow-hidden rounded-2xl border transition ${isOpen ? "border-violet bg-violet-soft/50 shadow-card" : "border-line bg-white"}`}>
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                    <span className="font-display text-[15.5px] font-semibold text-ink">{f.q}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[18px] leading-none ${isOpen ? "bg-violet text-white" : "bg-violet-soft text-violet"}`}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                        <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-body/85">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- final banner -------------------------- */

function FinalBanner() {
  return (
    <section className="relative overflow-hidden bg-ink-deep py-16 text-center sm:py-20">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-violet/40 blur-[100px]" />
      <div className="relative mx-auto max-w-3xl px-5">
        <Reveal>
          <h2 className="font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.015em] text-white sm:text-[44px]">
            Even the world&apos;s best receptionist<br />
            <span className="text-pink">can handle only one call at a time.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-white/65">
            BookingBee handles multiple calls simultaneously, turning your front desk into a 24/7 booking engine.
          </p>
          <a href="#demo" className="mt-8 inline-block rounded-full bg-gold px-8 py-4 font-display text-[16px] font-semibold text-ink shadow-lift transition hover:-translate-y-0.5 hover:bg-gold-bright">
            Book A Demo
          </a>
          <div className="mx-auto mt-10 flex h-24 w-24 items-center justify-center rounded-full bg-violet/30">
            <BeeMark className="h-20 w-20" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ footer ----------------------------- */

function Footer() {
  return (
    <footer className="bg-ink-deep pb-10 pt-14 text-white/70">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <BeeMark className="h-9 w-9" />
              <span className="font-display text-[20px] font-bold text-white">Booking<span className="text-gold">Bee</span></span>
            </a>
            <p className="mt-4 text-[13.5px] leading-relaxed">
              Email: <a className="text-white underline-offset-2 hover:underline" href="mailto:sales-team@bookingbee.ai">sales-team@bookingbee.ai</a><br />
              Phone: <a className="text-white underline-offset-2 hover:underline" href="tel:+13023033005">+1 (302) 303 3005</a><br />
              Address: 1007 N Orange St. 4th Floor Suite #1396, Wilmington, Delaware 19801, United States
            </p>
          </div>
          <div>
            <p className="font-display text-[15px] font-semibold text-white">Solutions</p>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {["AI First Salon Software", "AI-Hair Salon Software", "AI-Nail Salon Software", "AI-Spa Software", "AI First Med Spa Software", "AI First Barber software"].map((l) => (
                <li key={l}><a href="#channels" className="hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-[15px] font-semibold text-white">Quick Links</p>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {[["About Us", "#story"], ["Contact Us", "#demo"], ["Schedule a demo", "#demo"], ["FAQ", "#faq"], ["Pricing", "#demo"]].map(([l, h]) => (
                <li key={l}><a href={h} className="hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[12.5px]">
          <p>© 2026 BookingBee Inc.</p>
          <p>Terms · Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------ popup ------------------------------ */

function Popup() {
  const [show, setShow] = useState(false);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2500);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-ink-deep/60 px-4 backdrop-blur-sm"
          role="dialog"
          aria-label="Free revenue report"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative w-full max-w-[420px] overflow-hidden rounded-[24px] bg-white shadow-lift"
          >
            <button
              aria-label="Close"
              onClick={() => setShow(false)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-violet text-white shadow-card hover:bg-violet-dark"
            >
              ✕
            </button>
            <div className="relative bg-gold px-6 pb-6 pt-8 text-center">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white/25">
                <BeeMark className="h-24 w-24" />
              </div>
              <div className="mx-auto mt-4 w-fit rounded-2xl border border-line bg-white px-4 py-3 shadow-card">
                <p className="text-[11px] font-semibold text-muted">Lost Revenue</p>
                <p className="font-display text-[22px] font-bold text-pink">$6,240 <span className="text-[14px]">↓</span></p>
                <p className="text-[11px] text-muted">Revenue dropping</p>
              </div>
            </div>
            <div className="px-6 py-6 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet px-3.5 py-1.5 text-[12px] font-semibold text-violet">
                ▤ Free Revenue Report
              </span>
              <h3 className="mt-4 font-display text-[24px] font-bold leading-tight text-ink">
                Check How Much Revenue Your Salon Is <span className="text-pink">Losing to Missed Calls</span>
              </h3>
              <p className="mt-2.5 text-[14px] text-muted">Get your free report and uncover lost revenue.</p>
              {sent ? (
                <p className="mt-5 rounded-xl bg-violet-soft px-4 py-3 text-[14px] font-medium text-violet">Thanks! Your free revenue report is on its way.</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-5 space-y-3">
                  <input required placeholder="Name" className="w-full rounded-xl border border-line bg-violet-pale/50 px-4 py-3 text-[14.5px] text-ink outline-none placeholder:text-muted/70 focus:border-violet focus:ring-2 focus:ring-violet/20" />
                  <input required type="email" placeholder="Email" className="w-full rounded-xl border border-line bg-violet-pale/50 px-4 py-3 text-[14.5px] text-ink outline-none placeholder:text-muted/70 focus:border-violet focus:ring-2 focus:ring-violet/20" />
                  <input required type="tel" placeholder="Phone number" className="w-full rounded-xl border border-line bg-violet-pale/50 px-4 py-3 text-[14.5px] text-ink outline-none placeholder:text-muted/70 focus:border-violet focus:ring-2 focus:ring-violet/20" />
                  <button type="submit" className="block w-full rounded-full bg-violet py-3.5 font-display text-[15px] font-semibold text-white transition hover:bg-violet-dark">
                    See What I&apos;m Losing
                  </button>
                </form>
              )}
              <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[12.5px] text-muted">
                <svg className="h-4 w-4 text-violet" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6l-8-4Z" /><path d="m9 12 2 2 4-4" /></svg>
                Takes less than 30 seconds
              </p>
            </div>
          </motion.div>
          <button onClick={() => setShow(false)} className="text-[13.5px] font-medium text-white/90 underline underline-offset-4 hover:text-white">
            Thanks, I&apos;m not interested
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* --------------------------- chat widget --------------------------- */

function ChatWidget() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-4 right-4 z-[90] flex flex-col items-end gap-3">
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="w-[320px] overflow-hidden rounded-[20px] border border-line bg-white shadow-lift"
        >
          <div className="flex items-center gap-3 bg-ink-deep px-4 py-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold"><BeeMark className="h-7 w-7" /></span>
            <div>
              <p className="font-display text-[14px] font-semibold text-white">Talk to Danielle</p>
              <p className="flex items-center gap-1.5 text-[11.5px] text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-dot" /> Our AI receptionist · live now
              </p>
            </div>
            <button aria-label="Close chat" onClick={() => setOpen(false)} className="ml-auto text-white/70 hover:text-white">✕</button>
          </div>
          <div className="space-y-3 p-4 text-[13.5px] leading-relaxed">
            <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-violet-soft px-3.5 py-2.5 text-ink">Hi! I&apos;m Danielle, BookingBee&apos;s AI receptionist. 👋</p>
            <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-violet-soft px-3.5 py-2.5 text-ink">Want to see how I answer a real salon call? Book a live demo — it takes less than 30 seconds.</p>
            <a href="#demo" onClick={() => setOpen(false)} className="block rounded-full bg-gold py-2.5 text-center font-display text-[13px] font-semibold text-ink">Book a Demo</a>
            <p className="text-center text-[11.5px] text-muted">Demo widget — no messages are sent anywhere.</p>
          </div>
        </motion.div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Talk to Danielle"
        className="flex items-center gap-3 rounded-full bg-white py-2 pl-4 pr-2 shadow-lift transition hover:-translate-y-0.5"
      >
        <span className="flex items-center gap-2">
          <Waveform />
          <span className="text-left leading-tight">
            <span className="block font-display text-[13px] font-semibold text-ink">Talk to Danielle</span>
            <span className="block text-[11px] text-muted">Our AI receptionist · live now</span>
          </span>
        </span>
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gold">
          <BeeMark className="h-8 w-8" />
          <span className="absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-white bg-gold" />
        </span>
      </button>
    </div>
  );
}

/* ------------------------------ page ------------------------------- */

export default function Page() {
  return (
    <main className="overflow-x-clip bg-white font-body text-body">
      <Header />
      <Hero />
      <Stats />
      <MeetTyani />
      <Channels />
      <Handles />
      <Testimonials />
      <Integrations />
      <Swipe />
      <Steps />
      <Faq />
      <FinalBanner />
      <AnswerEveryCall />
      <Footer />
      <Popup />
      <ChatWidget />
    </main>
  );
}
