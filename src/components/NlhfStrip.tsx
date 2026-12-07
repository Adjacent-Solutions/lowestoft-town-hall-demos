export function NlhfStrip() {
  return (
    <aside
      className="nlhf-strip border-y border-ltc-cream/80 px-4 py-4 text-ltc-dkblue"
      aria-label="Funder acknowledgement"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed">
          Supported by the{" "}
          <strong className="font-semibold">National Lottery Heritage Fund</strong>
          , Towns Fund, East Suffolk Council, Historic England and the
          Architectural Heritage Fund.
        </p>
        <p className="shrink-0 text-xs uppercase tracking-[0.14em] text-ltc-petrol">
          Heritage · Community · Venue
        </p>
      </div>
    </aside>
  );
}
