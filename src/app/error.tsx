"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#F3EEE3] text-[#111111]">
      <p className="eyebrow">System Notice</p>
      <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
        Something interrupted this view.
      </h1>
      <p className="text-[#656158] max-w-md mb-8">
        No data was lost. You can reload the interface safely below.
      </p>
      <button type="button" onClick={() => reset()} className="btn-primary">
        Try again <span>↻</span>
      </button>
    </main>
  );
}