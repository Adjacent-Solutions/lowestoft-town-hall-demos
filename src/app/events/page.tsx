import type { Metadata } from "next";
import { DemoBanner } from "@/components/DemoBanner";
import { NlhfStrip } from "@/components/NlhfStrip";
import { EventsBoard } from "./EventsBoard";

export const metadata: Metadata = {
  title: "Events & booking demo",
  description:
    "Community events calendar, ticket enquiry and volunteer CMS editing demo.",
};

export default function EventsPage() {
  return (
    <main>
      <DemoBanner label="Demo 2 · Community events & booking" />

      <header className="relative isolate overflow-hidden bg-ltc-petrol text-white">
        <div
          className="hero-media absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80)",
          }}
          role="img"
          aria-label="Audience at a community event"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ltc-dkblue via-ltc-petrol/90 to-ltc-teal/70" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:py-28">
          <p className="animate-fade-up text-sm font-medium uppercase tracking-[0.2em] text-ltc-cream">
            Lowestoft Town Hall
          </p>
          <h1 className="animate-fade-up-delay mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            Events for the whole town
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-lg leading-relaxed text-white/90">
            Listings staff and volunteers can update themselves — with ticket
            enquiries ready to connect to your booking platform.
          </p>
          <a
            href="#book"
            className="animate-fade-up-delay-2 mt-8 inline-flex bg-ltc-red px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#7f080c]"
          >
            Browse & enquire
          </a>
        </div>
      </header>

      <NlhfStrip />
      <EventsBoard />

      <footer className="bg-ltc-cream text-ltc-dkblue">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl font-bold">Town Hall events</p>
            <p className="mt-1 text-sm text-ltc-petrol">
              Demo by Adjacent Solutions Ltd · Not an official Council site
            </p>
          </div>
          <p className="text-sm">
            Volunteer edit view uses local browser storage only.
          </p>
        </div>
      </footer>
    </main>
  );
}
