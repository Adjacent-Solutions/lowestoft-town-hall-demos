"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { DemoEvent, defaultEvents } from "@/lib/events";

const STORAGE_KEY = "adjacent-lth-demo-events";

export function EventsBoard() {
  const [events, setEvents] = useState<DemoEvent[]>(defaultEvents);
  const [selectedId, setSelectedId] = useState(defaultEvents[0].id);
  const [enquirySent, setEnquirySent] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as DemoEvent[];
      if (Array.isArray(parsed) && parsed.length) {
        setEvents(parsed);
        setSelectedId(parsed[0].id);
      }
    } catch {
      /* ignore corrupt demo data */
    }
  }, []);

  const selected = useMemo(
    () => events.find((e) => e.id === selectedId) ?? events[0],
    [events, selectedId]
  );

  function onEnquiry(e: FormEvent) {
    e.preventDefault();
    setEnquirySent(true);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-ltc-teal">
            Forthcoming events
          </p>
          <h2 className="mt-2 text-3xl font-bold text-ltc-dkblue sm:text-4xl">
            What’s on at the Town Hall
          </h2>
        </div>
        <Link
          href="/events/edit"
          className="inline-flex items-center justify-center border border-ltc-teal bg-white px-4 py-2.5 text-sm font-semibold text-ltc-teal transition hover:bg-ltc-teal hover:text-white"
        >
          Volunteer CMS · edit listings
        </Link>
      </div>

      <ul className="mt-10 divide-y divide-ltc-blue/30 border-y border-ltc-blue/30">
        {events.map((event) => {
          const active = event.id === selected?.id;
          return (
            <li key={event.id}>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(event.id);
                  setEnquirySent(false);
                }}
                className={`flex w-full flex-col gap-2 px-1 py-5 text-left transition sm:flex-row sm:items-center sm:justify-between ${
                  active ? "bg-ltc-cream/40" : "hover:bg-ltc-grey/80"
                }`}
              >
                <div>
                  <p className="text-sm font-medium uppercase tracking-wide text-ltc-red">
                    {event.dateLabel}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-ltc-dkblue">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-sm text-ltc-muted">
                    {event.time} · {event.place}
                  </p>
                </div>
                <p className="text-sm font-semibold text-ltc-teal">{event.price}</p>
              </button>
            </li>
          );
        })}
      </ul>

      {selected && (
        <div
          id="book"
          className="mt-12 grid gap-10 border border-ltc-blue/30 bg-white p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <h3 className="text-2xl font-bold text-ltc-dkblue">{selected.title}</h3>
            <p className="mt-3 leading-relaxed text-ltc-muted">{selected.summary}</p>
            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="uppercase tracking-wide text-ltc-petrol">When</dt>
                <dd className="mt-1 font-medium text-ltc-ink">
                  {selected.dateLabel}, {selected.time}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-wide text-ltc-petrol">Where</dt>
                <dd className="mt-1 font-medium text-ltc-ink">{selected.place}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wide text-ltc-petrol">Tickets</dt>
                <dd className="mt-1 font-medium text-ltc-ink">{selected.price}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-ltc-grey p-5">
            <h4 className="font-semibold text-ltc-dkblue">Ticket enquiry</h4>
            <p className="mt-2 text-sm text-ltc-muted">
              Demo flow — live delivery would hand off to your booking and
              payments provider with sales reporting for staff.
            </p>
            {enquirySent ? (
              <p className="mt-6 text-sm font-medium text-ltc-teal" role="status">
                Enquiry captured for “{selected.title}”. Nothing was charged.
              </p>
            ) : (
              <form onSubmit={onEnquiry} className="mt-5 space-y-3">
                <label className="block text-sm">
                  <span className="font-medium text-ltc-dkblue">Email</span>
                  <input
                    required
                    type="email"
                    className="mt-1 w-full border border-ltc-blue/50 px-3 py-2 outline-none ring-ltc-teal focus:ring-2"
                  />
                </label>
                <label className="block text-sm">
                  <span className="font-medium text-ltc-dkblue">Tickets</span>
                  <input
                    required
                    type="number"
                    min={1}
                    defaultValue={2}
                    className="mt-1 w-full border border-ltc-blue/50 px-3 py-2 outline-none ring-ltc-teal focus:ring-2"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full bg-ltc-teal px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-ltc-dkblue"
                >
                  Request tickets
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
