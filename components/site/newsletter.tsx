"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "@/components/ui/icons";

export function Newsletter({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const dark = tone === "dark";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Enter a valid email address, for example name@example.com.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className={`flex items-start gap-3 border p-5 ${
          dark ? "border-paper/20 bg-paper/5 text-paper" : "border-line bg-white text-ink"
        }`}
        role="status"
      >
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white">
          <Check />
        </span>
        <div>
          <p className="text-sm font-semibold">That address looks right — but this is a preview build.</p>
          <p className={`mt-1 text-xs leading-relaxed ${dark ? "text-paper/60" : "text-graphite"}`}>
            Newsletter delivery is not connected yet, so nothing has been sent or stored. In
            production this form sends the address to your chosen email provider.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label
        htmlFor="newsletter-email"
        className={`mb-2 block text-[0.6875rem] font-medium uppercase tracking-[0.12em] ${
          dark ? "text-paper/60" : "text-graphite"
        }`}
      >
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          placeholder="you@example.com"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "newsletter-error" : "newsletter-hint"}
          className={`w-full border px-4 py-3 text-sm focus:outline-none focus:ring-0 ${
            dark
              ? "border-paper/25 bg-transparent text-paper placeholder:text-paper/40 focus:border-paper"
              : "border-ink/25 bg-white text-ink placeholder:text-graphite/50 focus:border-accent"
          }`}
        />
        <button
          type="submit"
          className={`shrink-0 px-6 py-3 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
            dark
              ? "bg-paper text-ink hover:bg-accent hover:text-white"
              : "bg-ink text-paper hover:bg-accent"
          }`}
        >
          Subscribe
        </button>
      </div>
      {error ? (
        <p id="newsletter-error" className="mt-2 text-xs font-medium text-accent">
          {error}
        </p>
      ) : null}
      <p
        id="newsletter-hint"
        className={`mt-3 text-xs leading-relaxed ${dark ? "text-paper/45" : "text-graphite"}`}
      >
        The Index, weekly: one email, the stories and tools worth your time. No data is sent
        from this preview build. Read our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-accent">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
