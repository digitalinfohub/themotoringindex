"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowUpRight, Check } from "@/components/ui/icons";
import { site } from "@/lib/site";

const topics = [
  { value: "editorial", label: "Editorial enquiry" },
  { value: "correction", label: "Correction request" },
  { value: "commercial", label: "Commercial or partnership" },
  { value: "accessibility", label: "Accessibility feedback" },
  { value: "privacy", label: "Privacy or data request" },
];

const recipient = site.email;

export function ContactForm() {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("editorial");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prepared, setPrepared] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = "Please tell us your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = "Enter a valid email address, for example name@example.com.";
    }
    if (message.trim().length < 10) {
      next.message = "Please add a little more detail (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      setPrepared(false);
      return;
    }

    const topicLabel =
      topics.find((item) => item.value === topic)?.label ?? "Enquiry";
    const subject = `${topicLabel} — The Motoring Index`;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Enquiry type: ${topicLabel}`,
      "",
      message.trim(),
      "",
      "Sent via The Motoring Index contact page.",
    ].join("\n");

    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setPrepared(true);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-5 sm:p-7">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="field-label">
              Your name
            </label>
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) setErrors((current) => ({ ...current, name: "" }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${id}-name-error` : undefined}
              className="field-input"
            />
            {errors.name ? (
              <p id={`${id}-name-error`} className="field-error" role="alert">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={`${id}-email`} className="field-label">
              Email address
            </label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setErrors((current) => ({ ...current, email: "" }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${id}-email-error` : undefined}
              className="field-input"
            />
            {errors.email ? (
              <p id={`${id}-email-error`} className="field-error" role="alert">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor={`${id}-topic`} className="field-label">
            What is this about?
          </label>
          <select
            id={`${id}-topic`}
            name="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="field-select"
          >
            {topics.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <p className="field-hint">
            Corrections are handled under our{" "}
            <Link
              href="/about/corrections-policy"
              className="underline decoration-line underline-offset-2 hover:text-accent"
            >
              corrections policy
            </Link>
            . Accessibility reports are handled under our{" "}
            <Link
              href="/accessibility"
              className="underline decoration-line underline-offset-2 hover:text-accent"
            >
              accessibility statement
            </Link>
            .
          </p>
        </div>

        <div className="mt-6">
          <label htmlFor={`${id}-message`} className="field-label">
            Message
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={6}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (errors.message) setErrors((current) => ({ ...current, message: "" }));
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={`${id}-message-hint${errors.message ? ` ${id}-message-error` : ""}`}
            className="w-full border border-ink/20 bg-transparent px-3 py-2.5 text-[0.9375rem] leading-relaxed text-ink placeholder:text-graphite/50 focus:border-accent focus:outline-none"
          />
          <p id={`${id}-message-hint`} className="field-hint">
            Do not include passwords, bank details or other sensitive information.
          </p>
          {errors.message ? (
            <p id={`${id}-message-error`} className="field-error" role="alert">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-[0.6875rem] leading-relaxed text-graphite">
            Submitting opens your own email app with this message ready to send. Nothing is
            transmitted to, or stored by, this website.
          </p>
          <button type="submit" className="btn-primary shrink-0">
            Open email draft <ArrowUpRight />
          </button>
        </div>
      </form>

      {prepared ? (
        <div
          className="mt-4 flex items-start gap-3 border border-line bg-paper-deep/60 p-4"
          role="status"
        >
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white">
            <Check />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">
              Your email app should have opened with the message prepared.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-graphite">
              You still need to press send in that app. If nothing opened, email us directly at{" "}
              <a
                href={`mailto:${recipient}`}
                className="underline decoration-line underline-offset-2 hover:text-accent"
              >
                {recipient}
              </a>
              . This website did not receive or store your message.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
