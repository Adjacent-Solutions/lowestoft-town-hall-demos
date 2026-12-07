"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DemoBanner } from "@/components/DemoBanner";
import { DemoEvent, defaultEvents } from "@/lib/events";

const STORAGE_KEY = "adjacent-lth-demo-events";

export default function EventsEditPage() {
  const [events, setEvents] = useState<DemoEvent[]>(defaultEvents);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as DemoEvent[];
      if (Array.isArray(parsed) && parsed.length) setEvents(parsed);
    } catch {
      /* ignore */
    }
  }, []);

  function update(id: string, patch: Partial<DemoEvent>) {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, ...patch } : event))
    );
    setSaved(false);
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    setSaved(true);
  }

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    setEvents(defaultEvents);
    setSaved(false);
  }

  return (
    <main className="min-h-screen bg-ltc-grey">
      <DemoBanner label="Volunteer CMS · edit events (demo)" />

      <div className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-ltc-teal">
          Content management
        </p>
        <h1 className="mt-2 text-3xl font-bold text-ltc-dkblue">
          Edit event listings
        </h1>
        <p className="mt-3 text-ltc-muted leading-relaxed">
          Plain form fields for non-technical staff and volunteers. On a live
          project this would be Payload CMS (or equivalent) with roles,
          previews and publish workflow — here changes stay in your browser.
        </p>

        <div className="mt-8 space-y-6">
          {events.map((event) => (
            <article
              key={event.id}
              className="space-y-3 border border-ltc-blue/30 bg-white p-5"
            >
              <label className="block text-sm">
                <span className="font-medium text-ltc-dkblue">Title</span>
                <input
                  value={event.title}
                  onChange={(e) => update(event.id, { title: e.target.value })}
                  className="mt-1 w-full border border-ltc-blue/50 px-3 py-2 outline-none ring-ltc-teal focus:ring-2"
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="font-medium text-ltc-dkblue">Date label</span>
                  <input
                    value={event.dateLabel}
                    onChange={(e) =>
                      update(event.id, { dateLabel: e.target.value })
                    }
                    className="mt-1 w-full border border-ltc-blue/50 px-3 py-2 outline-none ring-ltc-teal focus:ring-2"
                  />
                </label>
                <label className="block text-sm">
                  <span className="font-medium text-ltc-dkblue">Price</span>
                  <input
                    value={event.price}
                    onChange={(e) => update(event.id, { price: e.target.value })}
                    className="mt-1 w-full border border-ltc-blue/50 px-3 py-2 outline-none ring-ltc-teal focus:ring-2"
                  />
                </label>
              </div>
              <label className="block text-sm">
                <span className="font-medium text-ltc-dkblue">Summary</span>
                <textarea
                  value={event.summary}
                  onChange={(e) => update(event.id, { summary: e.target.value })}
                  rows={3}
                  className="mt-1 w-full border border-ltc-blue/50 px-3 py-2 outline-none ring-ltc-teal focus:ring-2"
                />
              </label>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={save}
            className="bg-ltc-teal px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-ltc-dkblue"
          >
            Save to browser
          </button>
          <button
            type="button"
            onClick={reset}
            className="border border-ltc-dkblue px-5 py-2.5 text-sm font-semibold text-ltc-dkblue"
          >
            Reset defaults
          </button>
          <Link
            href="/events"
            className="px-5 py-2.5 text-sm font-semibold text-ltc-teal underline-offset-2 hover:underline"
          >
            View public events page
          </Link>
        </div>
        {saved && (
          <p className="mt-4 text-sm font-medium text-ltc-teal" role="status">
            Saved. Open the events page to see your edits.
          </p>
        )}
      </div>
    </main>
  );
}
