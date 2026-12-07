import Link from "next/link";

export function DemoBanner({ label }: { label: string }) {
  return (
    <div className="bg-ltc-dkblue text-white text-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <p>
          <span className="font-medium">Adjacent Solutions Ltd demo</span>
          <span className="mx-2 opacity-50">·</span>
          <span className="opacity-90">{label}</span>
        </p>
        <Link href="/" className="underline-offset-2 hover:underline">
          All demos
        </Link>
      </div>
    </div>
  );
}
