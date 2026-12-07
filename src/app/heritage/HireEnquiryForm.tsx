"use client";

import { FormEvent, useState } from "react";

export function HireEnquiryForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div
        className="border border-ltc-teal/30 bg-ltc-grey p-8"
        role="status"
      >
        <p className="text-lg font-semibold text-ltc-dkblue">Enquiry recorded</p>
        <p className="mt-2 text-ltc-muted">
          In production this would email the Town Hall team and create a CRM or
          booking follow-up. Demo only — nothing was sent.
        </p>
        <button
          type="button"
          className="mt-6 text-sm font-medium text-ltc-teal underline-offset-2 hover:underline"
          onClick={() => setSent(false)}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 border border-ltc-blue/30 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(0,53,95,0.5)] sm:p-8"
      noValidate
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ltc-dkblue">
          Your name
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="mt-1.5 w-full border border-ltc-blue/50 bg-white px-3 py-2.5 text-ltc-ink outline-none ring-ltc-teal focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-ltc-dkblue">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1.5 w-full border border-ltc-blue/50 bg-white px-3 py-2.5 text-ltc-ink outline-none ring-ltc-teal focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor="space" className="block text-sm font-medium text-ltc-dkblue">
          Space
        </label>
        <select
          id="space"
          name="space"
          className="mt-1.5 w-full border border-ltc-blue/50 bg-white px-3 py-2.5 text-ltc-ink outline-none ring-ltc-teal focus:ring-2"
          defaultValue="Community Hall"
        >
          <option>Council Chamber</option>
          <option>Community Hall</option>
          <option>Café / courtyard</option>
          <option>Co-working desk</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ltc-dkblue">
          What are you planning?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="mt-1.5 w-full border border-ltc-blue/50 bg-white px-3 py-2.5 text-ltc-ink outline-none ring-ltc-teal focus:ring-2"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-ltc-red px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#7f080c]"
      >
        Submit enquiry
      </button>
    </form>
  );
}
