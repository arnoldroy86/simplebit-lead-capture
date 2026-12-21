import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  Globe2,
  Link2,
  MapPin,
  MousePointer2,
  WalletCards,
} from "lucide-react";

import { Logo } from "@/components/simplebit/brand";
import { LeadForm } from "@/components/simplebit/lead-form";
import { ProductShowcase } from "@/components/simplebit/product-showcase";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Simplebit | Simple payments for online businesses in Dubai" },
      {
        name: "description",
        content: "Meet Simplebit, the Dubai-built payment platform bringing checkout, payment links and clear reporting together for online businesses.",
      },
      { property: "og:title", content: "Simplebit | Payments built for your next big move" },
      {
        property: "og:description",
        content: "One refreshingly simple platform for online checkout, payment links and payment reporting. Built in Dubai.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    number: "01",
    title: "A checkout that feels effortless",
    description: "Make paying you the easiest part of your customer’s day, with a clean checkout designed to keep them moving.",
    icon: WalletCards,
    className: "bg-lime-soft",
  },
  {
    number: "02",
    title: "Payment links in a few clicks",
    description: "Turn a message, email or social conversation into a paid order — no complicated setup or storefront required.",
    icon: Link2,
    className: "bg-card",
  },
  {
    number: "03",
    title: "Clarity on every dirham",
    description: "Bring your payment activity into one clear view, so you spend less time piecing together the numbers.",
    icon: BarChart3,
    className: "bg-peach/45",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us about your business",
    description: "Share a few details in the enquiry form. It takes a couple of minutes, not a whole afternoon.",
  },
  {
    number: "02",
    title: "Shape your Simplebit setup",
    description: "Talk through how you sell and which ways of getting paid fit your business best.",
  },
  {
    number: "03",
    title: "Make your next move",
    description: "Bring checkout, payment links and reporting together around one refreshingly simple platform.",
  },
];

const faqs = [
  {
    question: "Who is Simplebit for?",
    answer: "Simplebit is designed for online businesses that want a simpler way to accept and keep track of customer payments — from ecommerce stores to digital services and growing startups.",
  },
  {
    question: "What can I do with Simplebit?",
    answer: "The platform brings together online checkout, shareable payment links and a clear view of payment activity. Use the enquiry form to tell us what your business needs and explore the right setup with the team.",
  },
  {
    question: "Is Simplebit only for businesses in Dubai?",
    answer: "Simplebit is based in Dubai and built with the city’s international outlook. If you run an online business elsewhere, send an enquiry and tell us where you operate so the team can discuss your needs.",
  },
  {
    question: "Do I need a website to use payment links?",
    answer: "Payment links are designed for selling without a traditional checkout. Share a link directly with your customer instead of sending them through a full online store.",
  },
  {
    question: "What happens after I send an enquiry?",
    answer: "Your details go to the Simplebit team so they can learn about your business and continue the conversation. Submitting the form is free and comes with no commitment.",
  },
];

function Index() {
  return (
    <main className="overflow-hidden bg-background font-sans text-foreground">
      <section id="top" className="relative min-h-[100svh] overflow-hidden bg-ink text-ink-foreground">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <header className="relative z-20 mx-auto flex h-24 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            <a href="#platform" className="rounded-sm text-sm font-medium text-ink-muted transition-colors hover:text-ink-foreground">Platform</a>
            <a href="#why-simplebit" className="rounded-sm text-sm font-medium text-ink-muted transition-colors hover:text-ink-foreground">Why Simplebit</a>
            <a href="#faq" className="rounded-sm text-sm font-medium text-ink-muted transition-colors hover:text-ink-foreground">FAQ</a>
          </nav>
          <Button asChild className="h-11 rounded-full px-5 font-bold shadow-none">
            <a href="#lead-form">Get started <ArrowUpRight /></a>
          </Button>
        </header>

        <div className="relative z-10 mx-auto grid w-full max-w-[90rem] gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(400px,0.75fr)] lg:min-h-[calc(100svh-6rem)] lg:items-center lg:gap-16 lg:px-12 lg:pb-24 lg:pt-14">
          <div className="hero-reveal">
            <div className="mb-7 flex flex-wrap items-center gap-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink-muted">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-2"><MapPin className="size-3.5 text-primary" />Dubai, UAE</span>
              <span>Built for online business</span>
            </div>
            <h1 className="max-w-3xl text-[clamp(3.4rem,6.3vw,6.6rem)] font-extrabold leading-[0.96] tracking-[-0.07em]">
              Payments built for your <span className="text-primary">next big move.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
              Simplebit brings online checkout, payment links and clear reporting into one refreshingly simple platform — built in Dubai for businesses going places.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-13 rounded-full px-7 text-sm font-bold shadow-none">
                <a href="#lead-form">Talk to our team <ArrowRight /></a>
              </Button>
              <Button asChild variant="ghost" className="h-13 rounded-full px-7 text-sm font-bold text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground">
                <a href="#platform">Explore the platform <ChevronRight /></a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-ink-muted">
              <span className="flex items-center gap-2"><Check className="size-4 text-primary" />One simple platform</span>
              <span className="flex items-center gap-2"><Check className="size-4 text-primary" />No-commitment enquiry</span>
            </div>
          </div>

          <div className="hero-reveal relative w-full max-w-[530px] justify-self-end [animation-delay:140ms]">
            <div className="absolute -right-8 -top-8 size-36 rounded-full bg-primary/15 blur-2xl" aria-hidden="true" />
            <div id="lead-form" className="relative scroll-mt-6 overflow-hidden rounded-[1.75rem] bg-card text-card-foreground shadow-2xl ring-1 ring-ink-foreground/10">
              <LeadForm />
            </div>
            <div className="float-slow absolute -bottom-8 -left-14 hidden items-center gap-3 rounded-2xl bg-lime-soft px-4 py-3 text-foreground shadow-xl xl:flex" aria-hidden="true">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary"><Check className="size-4" /></span>
              <span><span className="block text-[0.65rem] font-medium text-muted-foreground">Payment received</span><span className="mt-0.5 block text-sm font-extrabold">AED 1,250.00</span></span>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] sm:justify-between sm:px-8 lg:px-12">
          <span>Online checkout</span><span className="hidden opacity-45 sm:inline">◆</span>
          <span>Payment links</span><span className="hidden opacity-45 sm:inline">◆</span>
          <span>Clear reporting</span><span className="hidden opacity-45 sm:inline">◆</span>
          <span>One simple platform</span>
        </div>
      </div>

      <section id="why-simplebit" className="scroll-mt-4 py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-7 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Less friction. More forward.</p>
              <h2 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] sm:text-6xl">From first click to paid, keep it simple.</h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-muted-foreground lg:justify-self-end lg:text-lg lg:leading-8">
              Payments shouldn’t be another puzzle to solve. Simplebit brings the essential pieces together, so you can focus on the business behind every transaction.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.number} className={`feature-card flex min-h-[340px] flex-col rounded-[1.75rem] p-7 sm:p-8 ${feature.className}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-muted-foreground">/{feature.number}</span>
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-background/70"><Icon className="size-5" /></span>
                  </div>
                  <div className="mt-auto pt-16">
                    <h3 className="max-w-xs text-2xl font-extrabold leading-tight tracking-[-0.04em]">{feature.title}</h3>
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="platform" className="scroll-mt-4 bg-sand/55 py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Meet the platform</p>
            <h2 className="mt-5 text-4xl font-extrabold tracking-[-0.055em] sm:text-6xl">One platform. Less busywork.</h2>
          </div>
          <ProductShowcase />
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-ink-foreground sm:py-32">
        <div className="dubai-dots absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted"><MapPin className="size-4 text-primary" />Our home base</p>
            <h2 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-[-0.06em] sm:text-7xl">Made in Dubai.<br /><span className="text-primary">Ready for everywhere.</span></h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-ink-muted sm:text-lg">
              Dubai moves quickly and thinks globally. Simplebit is shaped by that same energy: simple tools for online businesses with customers, ideas and ambitions that reach beyond borders.
            </p>
            <div className="mt-9 grid max-w-lg grid-cols-2 gap-4">
              <div className="rounded-2xl border border-ink-foreground/12 p-5"><p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-muted">Perspective</p><p className="mt-2 font-bold">Local understanding</p></div>
              <div className="rounded-2xl border border-ink-foreground/12 p-5"><p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-muted">Direction</p><p className="mt-2 font-bold">Global ambition</p></div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl rounded-[2rem] border border-ink-foreground/12 bg-ink-foreground/5 p-6 sm:p-9">
            <div className="flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-muted"><span>25.2048° N</span><Globe2 className="size-4 text-primary" /><span>55.2708° E</span></div>
            <svg viewBox="0 0 520 270" fill="none" className="my-8 w-full text-primary" role="img" aria-label="A route from Dubai to the world">
              <path d="M52 196C118 70 234 54 300 130C354 192 401 170 468 66" stroke="currentColor" strokeWidth="2" strokeDasharray="6 9" />
              <circle cx="52" cy="196" r="10" fill="currentColor" /><circle cx="52" cy="196" r="20" stroke="currentColor" opacity="0.25" />
              <circle cx="300" cy="130" r="6" fill="currentColor" opacity="0.65" /><circle cx="468" cy="66" r="10" fill="currentColor" /><circle cx="468" cy="66" r="20" stroke="currentColor" opacity="0.25" />
            </svg>
            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-4">
              <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-muted">Starting point</p><p className="mt-2 text-3xl font-extrabold tracking-[-0.05em]">DXB</p></div>
              <ArrowRight className="mb-2 size-5 text-primary" />
              <div className="text-right"><p className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-muted">Destination</p><p className="mt-2 text-3xl font-extrabold tracking-[-0.05em]">THE WORLD</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Your next step</p>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.055em] sm:text-5xl">Big ambitions.<br />Simple beginning.</h2>
              <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground">Start with a conversation about how your business gets paid today — and where you want it to go next.</p>
            </div>
            <div className="divide-y border-y">
              {steps.map((step) => (
                <div key={step.number} className="grid gap-4 py-8 sm:grid-cols-[60px_0.8fr_1.2fr] sm:items-start sm:gap-7">
                  <span className="font-mono text-xs font-medium text-muted-foreground">/{step.number}</span>
                  <h3 className="text-xl font-extrabold tracking-[-0.035em]">{step.title}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-4 bg-lime-soft/55 py-24 sm:py-32">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-12">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Good questions</p>
            <h2 className="mt-5 text-4xl font-extrabold tracking-[-0.055em] sm:text-6xl">A little more clarity.</h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground">Still curious? Send an enquiry and tell us what you’d like to know.</p>
            <Button asChild variant="outline" className="mt-7 h-11 rounded-full bg-transparent px-5 font-bold">
              <a href="#lead-form">Ask us anything <ArrowUpRight /></a>
            </Button>
          </div>
          <Accordion type="single" collapsible className="border-t">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`} className="border-foreground/12">
                <AccordionTrigger className="py-6 text-base font-bold tracking-[-0.02em] hover:no-underline sm:text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 text-sm leading-7 text-muted-foreground sm:text-base">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-ink-foreground sm:px-12 sm:py-20 lg:px-20">
            <div className="cta-glow absolute inset-0" aria-hidden="true" />
            <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">Let’s talk Simplebit</p>
                <h2 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.03] tracking-[-0.06em] sm:text-6xl">Your next payment could be <span className="text-primary">this simple.</span></h2>
              </div>
              <Button asChild className="h-13 rounded-full px-7 text-sm font-bold shadow-none">
                <a href="#lead-form">Start a conversation <MousePointer2 /></a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-7 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <Logo className="text-foreground" />
          <p className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4" />Dubai, United Arab Emirates</p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground"><a href="#platform" className="hover:text-foreground">Platform</a><a href="#faq" className="hover:text-foreground">FAQ</a><a href="#top" className="hover:text-foreground">Back to top ↑</a></div>
        </div>
        <div className="mx-auto max-w-[90rem] px-5 pb-8 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground sm:px-8 lg:px-12">© 2026 Simplebit. Payments, made simple.</div>
      </footer>
    </main>
  );
}
