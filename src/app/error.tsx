"use client";

import { AlertTriangle } from "lucide-react";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="relative z-10 flex min-h-dvh items-center justify-center p-6">
      <section className="max-w-md rounded-[22px] border border-white/[0.07] bg-surface-2 p-8 text-center">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-400">
          <AlertTriangle className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="font-display text-xl font-semibold text-text-hi">
          Couldn&apos;t load your dashboard
        </h2>
        <p className="mt-2 text-sm text-text-mid">
          We had trouble reaching the database. Check your connection and try
          again.
        </p>
        <button
          onClick={reset}
          className="mt-6 rounded-xl bg-accent-solid px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Try again
        </button>
      </section>
    </div>
  );
}
