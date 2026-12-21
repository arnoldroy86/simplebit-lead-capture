import { createFileRoute } from "@tanstack/react-router";

import { Logo } from "@/components/simplebit/brand";
import { LeadForm } from "@/components/simplebit/lead-form";
import { ProductShowcase } from "@/components/simplebit/product-showcase";
import { WHATSAPP_NUMBER, whatsappReady } from "@/lib/lead-submissions";

const title = "SimpleBit | Payment Processing Solutions for UAE Businesses";
const description =
  "Discover smarter payment processing with SimpleBit. Competitive transaction rates, next-working-day settlement, powerful payment analytics and 24/7 support for UAE businesses.";
const address = "Concord Tower, Dubai Media City, Dubai, UAE";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SimpleBit",
          url: "https://www.simple-bit.com/",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Concord Tower, Dubai Media City",
            addressLocality: "Dubai",
            addressCountry: "AE",
          },
        },
      },
    ],
  }),
  component: Index,
});

type Card = [string, string];
const industries: Card[] = [
  [
    "Car rental",
    "Keep more of every rental. Simplify deposits, refunds and daily reconciliation across branches.",
  ],
  [
    "Tours and travel",
    "Make every booking easier to collect, track and reconcile, across channels and seasons.",
  ],
  ["E-commerce", "Improve your payment experience while keeping processing costs competitive."],
  [
    "Yacht and luxury experiences",
    "Premium payment experiences for high-value deposits and international guests.",
  ],
  [
    "More high-volume businesses",
    "Hospitality, healthcare, retail chains, education, professional services and logistics.",
  ],
];
const reasons: Card[] = [
  [
    "Keep more of every transaction",
    "Transparent, competitive rates discussed around your business volume and transaction profile.",
  ],
  [
    "Your money, without the unnecessary wait",
    "Next-working-day settlement under your agreed settlement terms, with payout tracking.",
  ],
  [
    "Every transaction, one clear view",
    "Monitoring, payment history, customer records, analytics, reconciliation and team access.",
  ],
  [
    "Get started without the extra costs",
    "AED 0 setup, standard integration, monthly platform and per-user fees. No minimum commitment.",
  ],
  [
    "Real support, whenever you need it",
    "24/7 direct support from a team that understands your account.",
  ],
  [
    "Accept payments wherever business happens",
    "Online cards, payment links, QR, digital wallets and mobile-friendly website checkout.",
  ],
];
const pains: Card[] = [
  ["High transaction fees", "Competitive rates structured around your business volume."],
  ["Slow settlements", "Next-working-day settlement under agreed terms."],
  [
    "Hidden charges",
    "No setup fee, no standard integration fee and no unnecessary platform charges.",
  ],
  ["Poor payment visibility", "One dashboard for payments, transactions, customers and payouts."],
  ["Unresponsive support", "24/7 direct support from a team that understands your account."],
  ["Complex integration", "Straightforward onboarding, integration documentation and support."],
];
const steps: Card[] = [
  [
    "1. Tell us about your business",
    "Share your company details, processing volumes and payment requirements.",
  ],
  [
    "2. Get your custom offer",
    "We review your profile and discuss a rate and payment solution that fit.",
  ],
  [
    "3. Start accepting payments",
    "Complete onboarding, connect your channels and manage transactions in SimpleBit.",
  ],
];

function Cta({ label = "Get Your Custom Transaction Rate" }) {
  return (
    <a
      href="#enquire"
      className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 font-bold text-primary-foreground transition hover:brightness-110"
    >
      {label}
    </a>
  );
}

function Section({
  heading,
  intro,
  cards,
  cta,
  dark,
}: {
  heading: string;
  intro?: string;
  cards?: Card[];
  cta: string;
  dark?: boolean;
}) {
  return (
    <section className={`px-5 py-20 ${dark ? "bg-ink text-ink-foreground" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{heading}</h2>
        {intro && <p className="mt-4 max-w-2xl text-lg opacity-75">{intro}</p>}
        <div className="my-10 grid gap-4 md:grid-cols-3">
          {cards?.map(([h, p]) => (
            <article
              key={h}
              className="rounded-xl border border-primary/20 bg-primary/5 p-6 transition hover:-translate-y-1"
            >
              <h3 className="text-xl font-bold">{h}</h3>
              <p className="mt-2 opacity-75">{p}</p>
            </article>
          ))}
        </div>
        <Cta label={cta} />
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="overflow-x-hidden bg-background pb-20 font-sans text-foreground md:pb-0">
      <section id="top" className="bg-ink px-5 pb-16 text-ink-foreground">
        <header className="mx-auto flex h-20 max-w-6xl items-center justify-between">
          <Logo />
          <Cta label="Get a Quote" />
        </header>
        <div className="mx-auto grid max-w-6xl items-center gap-10 pt-6 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest opacity-70">
              Payment infrastructure — Dubai, United Arab Emirates
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              Payments Built for Businesses That Move Millions.
            </h1>
            <p className="mt-4 text-lg opacity-75">
              Accept payments, aim to reduce processing costs and take control of your cash flow
              with smarter infrastructure for ambitious UAE businesses.
            </p>
            <ul className="mt-5 space-y-2">
              <li>✓ Competitive rates tailored to your business</li>
              <li>✓ Next-working-day settlement under agreed terms</li>
              <li>✓ Complete visibility in one dashboard</li>
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Cta label="Get Your Custom Rate" />
              <a
                href="#enquire"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-current px-6 font-bold"
              >
                Speak to Our Payments Team
              </a>
            </div>
          </div>
          <ProductShowcase />
        </div>
      </section>
      <Section
        heading="Built for Businesses That Process More."
        intro="From deposits and daily bookings to thousands of transactions."
        cards={industries}
        cta="Get a Custom Quote"
      />
      <Section
        heading="Stop Losing Money on Your Payment Infrastructure."
        intro="Your provider should help your business grow, not eat into margins or restrict cash flow."
        cards={reasons}
        cta="Get My Custom Rate"
      />
      <Section
        dark
        heading="Is Your Current Payment Provider Costing You More Than It Should?"
        intro="Common frustrations for growing businesses, and how SimpleBit answers them. Your business deserves a better payment partner."
        cards={pains}
        cta="Talk to SimpleBit"
      />
      <Section
        heading="Meet Maria. Your Business, Understood."
        intro="Ask in plain language about yesterday’s sales, unpaid customers, failed payments, transaction performance and payouts."
        cta="Request a Consultation"
      />
      <Section
        heading="Switch to Simpler Payments in Three Steps."
        cards={steps}
        cta="Switch to SimpleBit"
      />
      <section id="enquire" className="scroll-mt-4 bg-primary/10 px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-extrabold tracking-tight">
            Let’s Find a Better Payment Solution for Your Business.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Tell us about your business and our Dubai-based team will review your requirements.
          </p>
          <div className="mt-8 rounded-2xl border bg-card shadow-xl">
            <LeadForm />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-4xl font-extrabold tracking-tight">
          Your Payment Partner, Based in Dubai.
        </h2>
        <address className="my-5 not-italic">SimpleBit, {address}</address>
        <iframe
          title="Map showing Concord Tower, Dubai Media City"
          loading="lazy"
          className="mb-6 h-80 w-full rounded-xl border"
          src="https://maps.google.com/maps?q=Concord+Tower+Dubai+Media+City&output=embed"
        />
        <Cta label="Speak to Our Payments Team" />
      </section>
      <Section
        dark
        heading="Ready to Make Your Payments Work Smarter?"
        intro="Whether you process AED 100,000 or AED 10 million a month, let’s explore how SimpleBit can help with payment costs and cash flow. Transparent pricing, straightforward onboarding."
        cta="Get Your Custom Transaction Rate"
      />
      <footer className="px-5 py-10 text-sm">
        <div className="mx-auto max-w-6xl space-y-3">
          <Logo className="text-foreground" />
          <p>Payment Infrastructure · {address}</p>
          <a href="#enquire" className="underline">
            Contact Us
          </a>
          <p>© 2026 SimpleBit. All rights reserved.</p>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t bg-background p-3 md:hidden">
        <div className="grid flex-1">
          <Cta label="Get Your Custom Rate" />
        </div>
        {whatsappReady && (
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            className="rounded-lg border px-4 py-3 font-bold"
          >
            WhatsApp
          </a>
        )}
      </div>
      {whatsappReady && (
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          className="fixed bottom-6 right-6 z-40 hidden rounded-full border bg-card px-5 py-3 font-bold shadow-xl md:block"
        >
          WhatsApp
        </a>
      )}
    </main>
  );
}
