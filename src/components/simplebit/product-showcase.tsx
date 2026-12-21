import {
  BarChart3,
  Check,
  ChevronRight,
  CreditCard,
  LayoutDashboard,
  Link2,
  MoreHorizontal,
  ReceiptText,
  Settings,
  WalletCards,
} from "lucide-react";
import { useState, type ComponentType } from "react";

import { BrandMark } from "./brand";

type ProductView = "checkout" | "links" | "insights";
type ViewDefinition = {
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
};

const viewOrder: ProductView[] = ["checkout", "links", "insights"];
const views: Record<ProductView, ViewDefinition> = {
  checkout: {
    label: "Checkout",
    eyebrow: "Effortless by design",
    title: "A better way to say ‘paid’.",
    description:
      "Give customers a clean, familiar checkout while you keep every payment organised in one place.",
    icon: CreditCard,
  },
  links: {
    label: "Payment links",
    eyebrow: "No website required",
    title: "Turn a conversation into a sale.",
    description:
      "Create a branded payment link, share it with your customer, and keep track of what’s been paid.",
    icon: Link2,
  },
  insights: {
    label: "Insights",
    eyebrow: "Clarity at a glance",
    title: "See the story behind every sale.",
    description:
      "Follow payment activity and spot the patterns that help you make your next business decision.",
    icon: BarChart3,
  },
};

const bars = [38, 56, 44, 70, 61, 82, 67, 88, 74, 94, 81, 100];

function CheckoutPreview() {
  return (
    <div className="grid h-full place-items-center p-5 sm:p-8">
      <div className="w-full max-w-sm rounded-2xl bg-card p-5 text-card-foreground shadow-2xl sm:p-6">
        <div className="flex items-start justify-between border-b pb-5">
          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-muted-foreground">
              Sample checkout
            </p>
            <h3 className="mt-2 text-lg font-bold tracking-tight">Atelier Nara</h3>
          </div>
          <div className="flex size-9 items-center justify-center rounded-full bg-secondary">
            <WalletCards className="size-4" />
          </div>
        </div>
        <div className="py-5">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Order #1084</span>
            <span className="font-semibold">AED 1,250.00</span>
          </div>
          <div className="mt-5 space-y-2.5">
            <div className="flex items-center justify-between rounded-xl border-2 border-primary bg-primary/10 px-4 py-3">
              <span className="flex items-center gap-3 text-sm font-semibold">
                <CreditCard className="size-4" />
                Card
              </span>
              <span className="size-2.5 rounded-full bg-primary" />
            </div>
            <div className="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium text-muted-foreground">
              <WalletCards className="size-4" />
              Digital wallet
            </div>
          </div>
        </div>
        <div className="flex h-11 items-center justify-center rounded-xl bg-ink text-sm font-bold text-ink-foreground">
          Pay AED 1,250.00
        </div>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[0.65rem] text-muted-foreground">
          <Check className="size-3" />
          Simple, clear, secure
        </p>
      </div>
    </div>
  );
}

function LinksPreview() {
  const links = [
    { name: "Studio consultation", amount: "AED 850", status: "Paid" },
    { name: "Product deposit", amount: "AED 2,400", status: "Paid" },
    { name: "Custom order", amount: "AED 1,150", status: "Pending" },
  ];

  return (
    <div className="p-5 sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-muted">
            Sample links
          </p>
          <h3 className="mt-2 text-lg font-bold">Payment links</h3>
        </div>
        <div className="flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-xs font-bold text-primary-foreground">
          <Link2 className="size-3.5" />
          New link
        </div>
      </div>
      <div className="space-y-3">
        {links.map((link) => (
          <div
            key={link.name}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-ink-foreground/6 p-4"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-ink-foreground/8">
              <Link2 className="size-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{link.name}</p>
              <p className="mt-1 text-xs text-ink-muted">simplebit.pay / ••••••</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold">{link.amount}</p>
              <p
                className={`mt-1 text-[0.65rem] ${link.status === "Paid" ? "text-primary" : "text-ink-muted"}`}
              >
                {link.status}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between rounded-xl border border-ink-foreground/10 px-4 py-3 text-xs text-ink-muted">
        <span>Share by message, email or social</span>
        <ChevronRight className="size-4" />
      </div>
    </div>
  );
}

function InsightsPreview() {
  return (
    <div className="p-5 sm:p-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-muted">
            Sample overview
          </p>
          <h3 className="mt-2 text-lg font-bold">Payment activity</h3>
        </div>
        <div className="rounded-lg border border-ink-foreground/10 px-3 py-2 text-[0.65rem] text-ink-muted">
          Last 12 weeks
        </div>
      </div>
      <div className="mt-6 rounded-2xl bg-ink-foreground/6 p-5">
        <p className="text-xs text-ink-muted">Total received</p>
        <p className="mt-2 text-3xl font-extrabold tracking-[-0.04em]">AED 84,250</p>
        <div
          className="mt-6 flex h-28 items-end gap-1.5"
          role="img"
          aria-label="Sample rising weekly payment activity bar chart"
        >
          {bars.map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t-sm bg-primary/80"
              style={{ height: `${height}%` }}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-ink-foreground/10 p-4">
          <p className="text-[0.65rem] text-ink-muted">Payments</p>
          <p className="mt-2 text-xl font-bold">148</p>
        </div>
        <div className="rounded-xl border border-ink-foreground/10 p-4">
          <p className="text-[0.65rem] text-ink-muted">Average payment</p>
          <p className="mt-2 text-xl font-bold">AED 569</p>
        </div>
      </div>
    </div>
  );
}

export function ProductShowcase() {
  const [activeView, setActiveView] = useState<ProductView>("checkout");
  const active = views[activeView];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
      <div>
        <div
          role="tablist"
          aria-label="Product preview"
          className="mb-9 inline-flex rounded-full bg-secondary p-1.5"
        >
          {viewOrder.map((id) => {
            const view = views[id];
            const Icon = view.icon;
            const selected = activeView === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="product-preview-panel"
                onClick={() => setActiveView(id)}
                className={`flex h-10 items-center gap-2 rounded-full px-3 text-xs font-semibold transition-colors sm:px-4 ${selected ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Icon className="size-3.5" />
                <span className="hidden sm:inline">{view.label}</span>
              </button>
            );
          })}
        </div>
        <div key={activeView} className="preview-enter">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {active.eyebrow}
          </p>
          <h3 className="mt-4 max-w-md text-4xl font-extrabold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
            {active.title}
          </h3>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
            {active.description}
          </p>
        </div>
        <a
          href="#lead-form"
          className="mt-8 inline-flex items-center gap-2 rounded-lg text-sm font-bold underline decoration-primary decoration-2 underline-offset-8"
        >
          Explore what Simplebit could do for you <ChevronRight className="size-4" />
        </a>
      </div>

      <div className="relative">
        <div
          className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-primary/25 blur-2xl"
          aria-hidden="true"
        />
        <div className="overflow-hidden rounded-[1.75rem] bg-ink text-ink-foreground shadow-2xl ring-1 ring-ink-foreground/10">
          <div className="flex h-14 items-center justify-between border-b border-ink-foreground/10 px-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="size-7 rounded-lg" />
              <span className="text-xs font-bold">simplebit</span>
              <span className="rounded-full bg-ink-foreground/8 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-wider text-ink-muted">
                Preview
              </span>
            </div>
            <MoreHorizontal className="size-4 text-ink-muted" />
          </div>
          <div className="grid min-h-[440px] grid-cols-[52px_minmax(0,1fr)] sm:grid-cols-[64px_minmax(0,1fr)]">
            <div className="flex flex-col items-center gap-5 border-r border-ink-foreground/10 py-6 text-ink-muted">
              <LayoutDashboard className="size-4 text-primary" />
              <CreditCard className="size-4" />
              <ReceiptText className="size-4" />
              <BarChart3 className="size-4" />
              <Settings className="mt-auto size-4" />
            </div>
            <div
              id="product-preview-panel"
              role="tabpanel"
              key={activeView}
              className="preview-enter min-w-0"
            >
              {activeView === "checkout" ? <CheckoutPreview /> : null}
              {activeView === "links" ? <LinksPreview /> : null}
              {activeView === "insights" ? <InsightsPreview /> : null}
            </div>
          </div>
        </div>
        <p className="mt-4 text-center font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
          Illustrative product interface · Sample data
        </p>
      </div>
    </div>
  );
}
