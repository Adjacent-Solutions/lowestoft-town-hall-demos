import Link from "next/link";

export default function HomePage() {
  return (
    <main className="site-grain min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
        <p className="animate-fade-up text-sm font-medium uppercase tracking-[0.18em] text-ltc-teal">
          Adjacent Solutions Ltd
        </p>
        <h1 className="animate-fade-up-delay mt-4 max-w-3xl text-4xl font-bold text-ltc-dkblue sm:text-5xl">
          Lowestoft Town Hall bid demos
        </h1>
        <p className="animate-fade-up-delay-2 mt-5 max-w-2xl text-lg leading-relaxed text-ltc-muted">
          Two comparable public sites using the Lowestoft Town Council colour
          system — built in TypeScript to show venue storytelling, accessibility,
          events and volunteer-friendly editing.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <Link
            href="/heritage"
            className="group relative overflow-hidden rounded-sm border border-ltc-blue/40 bg-white shadow-[0_20px_50px_-30px_rgba(0,53,95,0.45)] transition duration-300 hover:-translate-y-1"
          >
            <div className="absolute inset-x-0 top-0 z-10 h-1 bg-ltc-red transition-all group-hover:h-1.5" />
            <div className="h-44 w-full overflow-hidden bg-ltc-dkblue">
              <img
                src="/images/town-hall-hero.jpg"
                alt="Lowestoft Town Hall exterior"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <p className="text-sm uppercase tracking-[0.14em] text-ltc-red">
                Demo 1
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-ltc-dkblue">
                Heritage & venue showcase
              </h2>
              <p className="mt-3 text-ltc-muted leading-relaxed">
                Brand-led Town Hall pages: spaces, accessibility, hire enquiry and
                NLHF acknowledgement.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-ltc-teal font-medium">
                Open demo
                <span aria-hidden className="transition group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Link>

          <Link
            href="/events"
            className="group relative overflow-hidden rounded-sm border border-ltc-blue/40 bg-white shadow-[0_20px_50px_-30px_rgba(0,53,95,0.45)] transition duration-300 hover:-translate-y-1"
          >
            <div className="absolute inset-x-0 top-0 z-10 h-1 bg-ltc-teal transition-all group-hover:h-1.5" />
            <div className="h-44 w-full overflow-hidden bg-ltc-petrol">
              <img
                src="/images/maritime-heritage.jpg"
                alt="Lowestoft coastal harbour and community heritage"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <p className="text-sm uppercase tracking-[0.14em] text-ltc-teal">
                Demo 2
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-ltc-dkblue">
                Community events & booking
              </h2>
              <p className="mt-3 text-ltc-muted leading-relaxed">
                Events calendar, ticket enquiry flow, and a simple volunteer CMS
                edit view.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-ltc-teal font-medium">
                Open demo
                <span aria-hidden className="transition group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Link>
        </div>

        <p className="mt-14 text-sm text-ltc-muted">
          Palette sampled from{" "}
          <a
            href="https://lowestofttowncouncil.gov.uk/"
            className="text-ltc-teal underline-offset-2 hover:underline"
          >
            lowestofttowncouncil.gov.uk
          </a>
          : burgundy, deep navy, teal, soft blue and cream.
        </p>
      </div>
    </main>
  );
}
