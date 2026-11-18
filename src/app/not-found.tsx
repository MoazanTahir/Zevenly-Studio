import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#F3EEE3] text-[#111111]">
      <p className="eyebrow">404 · Route Not Found</p>
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-4">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-[#656158] max-w-md mb-8">
        The link may have moved or been retired. Return to Zevriko Systems to
        continue exploring.
      </p>
      <Link href="/" className="btn-primary">
        Return home <span>↗</span>
      </Link>
    </main>
  );
}