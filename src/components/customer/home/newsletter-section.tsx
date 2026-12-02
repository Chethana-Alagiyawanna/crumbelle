"use client";

import {
  useId,
  useState,
} from "react";

import Link from "next/link";

import {
  Mail,
  CheckCircle2,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Input,
} from "@/components/ui/input";

import {
  Button,
} from "@/components/ui/button";

import type {
  NewsletterSectionProps,
} from "./types";

export function NewsletterSection({
  title = "A Little Sweetness in Your Inbox",
  description =
    "Discover new collections, special offers and sweet inspiration.",
  isSubmitting = false,
  error,
  successMessage,
  requireConsent = true,
  onSubscribe,
  className,
}: NewsletterSectionProps) {
  const consentId = useId();

  const [email, setEmail] =
    useState("");

  const [consent, setConsent] =
    useState(false);

  const [localError, setLocalError] =
    useState("");

  function handleSubscribe() {
    if (isSubmitting) {
      return;
    }

    const normalizedEmail =
      email.trim();

    setLocalError("");

    if (
      normalizedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        normalizedEmail
      )
    ) {
      setLocalError(
        "Please enter a valid email address."
      );

      return;
    }

    if (requireConsent && !consent) {
      setLocalError(
        "Please agree to receive newsletter emails."
      );

      return;
    }

    onSubscribe(
      normalizedEmail,
      consent
    );
  }

  return (
    <section
      className={cn(
        "rounded-brand-xl border border-border bg-blush px-5 py-10 text-center sm:px-10 sm:py-14",

        className
      )}
    >
      <div className="mx-auto max-w-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-burgundy">
          <Mail className="h-6 w-6" />
        </div>

        <p className="text-xs font-semibold tracking-widest text-burgundy uppercase">
          STAY IN THE LOOP
        </p>

        <h2 className="mt-3 font-serif text-3xl font-semibold text-burgundy sm:text-4xl">
          {title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {description}
        </p>

        {successMessage ? (
          <div
            role="status"
            className="mt-6 flex items-center justify-center gap-2 rounded-brand-md bg-success-light p-4 text-sm text-success"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" />

            {successMessage}
          </div>
        ) : (
          <form
            noValidate
            className="mt-6 space-y-4 text-left"
            onSubmit={(event) => {
              event.preventDefault();
              handleSubscribe();
            }}
          >
            <div className="flex flex-col items-start gap-3 sm:flex-row">
              <div className="w-full min-w-0 flex-1">
                <Input
                  aria-label="Newsletter email address"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Your email address"
                  value={email}
                  required
                  maxLength={254}
                  disabled={isSubmitting}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setLocalError("");
                  }}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                isLoading={isSubmitting}
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                Subscribe
              </Button>
            </div>

            {requireConsent && (
              <div className="flex items-start gap-2">
                <input
                  id={consentId}
                  type="checkbox"
                  checked={consent}
                  required
                  disabled={isSubmitting}
                  onChange={(event) => {
                    setConsent(
                      event.target.checked
                    );

                    setLocalError("");
                  }}
                  className="mt-1 h-4 w-4 shrink-0 accent-burgundy"
                />

                <label
                  htmlFor={consentId}
                  className="text-xs leading-relaxed text-text-secondary"
                >
                  I agree to receive promotional
                  emails from Crumbelle. I can
                  unsubscribe at any time.
                </label>
              </div>
            )}

            {(localError || error) && (
              <p
                role="alert"
                className="text-xs font-medium text-danger"
              >
                {localError || error}
              </p>
            )}
          </form>
        )}

        <p className="mt-5 text-xs text-text-muted">
          Read our{" "}

          <Link
            href="/privacy-policy"
            className="font-medium text-burgundy underline"
          >
            Privacy Policy
          </Link>

          {" "}to learn how we handle your information.
        </p>
      </div>
    </section>
  );
}