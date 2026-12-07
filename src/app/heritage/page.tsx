import type { Metadata } from "next";
import Link from "next/link";
import { DemoBanner } from "@/components/DemoBanner";
import { NlhfStrip } from "@/components/NlhfStrip";
import { HireEnquiryForm } from "./HireEnquiryForm";

export const metadata: Metadata = {
  title: "Lowestoft Town Hall — Heritage venue demo",
  description:
    "Demo heritage and venue website: spaces, accessibility, hire enquiry and funder acknowledgement.",
};

const spaces = [
  {
    name: "Council Chamber",
    detail: "Formal gatherings, talks and ceremonies beneath the historic ceiling.",
  },
  {
    name: "Community Hall",
    detail: "Flexible floor for markets, exhibitions, workshops and celebrations.",
  },
  {
    name: "Café & courtyard",
    detail: "Daytime hospitality with step-free access from the High Street side.",
  },
  {
    name: "Co-working desks",
    detail: "Quiet desks for local makers, freelancers and partner organisations.",
  },
];

export default function HeritagePage() {
  return (
    <main>
      <DemoBanner label="Demo 1 · Heritage & venue showcase" />

      <header className="relative isolate min-h-[88vh] overflow-hidden bg-ltc-dkblue text-white">
        <div
          className="hero-media absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://lowestofttowncouncil.gov.uk/wp-content/uploads/2026/05/Lowestoft-Town-Hall.jpg)",
          }}
          role="img"
          aria-label="Lowestoft Town Hall exterior"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ltc-dkblue/92 via-ltc-dkblue/70 to-ltc-petrol/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ltc-dkblue via-transparent to-black/20" />

        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-4 py-24">
          <p className="animate-fade-up text-sm font-medium uppercase tracking-[0.2em] text-ltc-cream">
            Lowestoft Town Hall
          </p>
          <h1 className="animate-fade-up-delay mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            A landmark reopening for the town
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-lg leading-relaxed text-white/90">
            Heritage restored for community life — exhibitions, café, hireable
            spaces and a home for Lowestoft’s stories.
          </p>
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
            <a
              href="#hire"
              className="bg-ltc-red px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#7f080c]"
            >
              Enquire about hire
            </a>
            <a
              href="#spaces"
              className="border border-white/70 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Explore spaces
            </a>
          </div>
        </div>
      </header>

      <NlhfStrip />

      <section
        id="spaces"
        className="mx-auto max-w-6xl px-4 py-20"
        aria-labelledby="spaces-heading"
      >
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-ltc-red">
          Spaces & facilities
        </p>
        <h2
          id="spaces-heading"
          className="mt-3 max-w-2xl text-3xl font-bold text-ltc-dkblue sm:text-4xl"
        >
          Rooms that work for ceremonies, community and everyday use
        </h2>
        <p className="mt-4 max-w-2xl text-ltc-muted leading-relaxed">
          Clear wayfinding, honest capacity guidance, and hire options that staff
          and volunteers can keep up to date without a developer.
        </p>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {spaces.map((space) => (
            <li
              key={space.name}
              className="border-l-4 border-ltc-teal pl-5"
            >
              <h3 className="text-xl font-semibold text-ltc-dkblue">
                {space.name}
              </h3>
              <p className="mt-2 text-ltc-muted leading-relaxed">
                {space.detail}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="bg-ltc-grey"
        aria-labelledby="access-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-ltc-teal">
              Accessibility
            </p>
            <h2
              id="access-heading"
              className="mt-3 text-3xl font-bold text-ltc-dkblue sm:text-4xl"
            >
              Designed so everyone can take part
            </h2>
            <p className="mt-4 text-ltc-muted leading-relaxed">
              Step-free routes, accessible WCs, hearing loop where fitted, and
              clear arrival information. The live site will meet WCAG 2.2 AA —
              this demo shows how access sits in the content structure, not as an
              afterthought.
            </p>
            <ul className="mt-6 space-y-3 text-ltc-ink">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ltc-red" />
                Opening times, travel and blue-badge parking called out early
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ltc-red" />
                Large type and high-contrast CTAs using Council brand colours
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ltc-red" />
                Forms labelled for screen readers and keyboard use
              </li>
            </ul>
          </div>
          <div className="relative min-h-72 overflow-hidden bg-ltc-petrol">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-70"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80)",
              }}
              role="img"
              aria-label="Sunlit historic interior with tall windows"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ltc-dkblue/80 to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-lg font-medium text-white">
              Inclusive by default — visitors, volunteers and hirers.
            </p>
          </div>
        </div>
      </section>

      <section
        id="hire"
        className="mx-auto max-w-6xl px-4 py-20"
        aria-labelledby="hire-heading"
      >
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-ltc-red">
              Venue hire
            </p>
            <h2
              id="hire-heading"
              className="mt-3 text-3xl font-bold text-ltc-dkblue sm:text-4xl"
            >
              Tell us what you need
            </h2>
            <p className="mt-4 text-ltc-muted leading-relaxed">
              Demo enquiry form — on a live build this would route to Town Hall
              staff and connect to your chosen booking and accounting tools.
            </p>
            <p className="mt-6 text-sm text-ltc-petrol">
              Looking for tickets instead? See the{" "}
              <Link href="/events" className="font-medium text-ltc-teal underline-offset-2 hover:underline">
                community events demo
              </Link>
              .
            </p>
          </div>
          <HireEnquiryForm />
        </div>
      </section>

      <footer className="bg-ltc-cream text-ltc-dkblue">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl font-bold">Lowestoft Town Hall</p>
            <p className="mt-1 text-sm text-ltc-petrol">
              Demo by Adjacent Solutions Ltd · Not an official Council site
            </p>
          </div>
          <p className="text-sm">
            Colours from lowestofttowncouncil.gov.uk · Gabarito + Roboto
          </p>
        </div>
      </footer>
    </main>
  );
}
