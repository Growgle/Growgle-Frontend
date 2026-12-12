"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Key, Mail, RefreshCw, Shield } from "lucide-react";
import RecoveryLayout, { RecoveryHeading } from "@/components/auth/RecoveryLayout";
import { forgotPassword } from "@/lib/services/authApi";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [invalidEmail, setInvalidEmail] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isLoading) return;

    const address = email.trim();
    const validationError = !address
      ? "Email is required."
      : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)
        ? "Enter a valid email address."
        : "";
    setError(validationError);
    setInvalidEmail(Boolean(validationError));
    if (validationError) return;

    setIsLoading(true);
    try {
      await forgotPassword({ email: address });
      setSentTo(address);
    } catch (err) {
      setError(err.message || "Failed to send reset link.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <RecoveryLayout>
      {sentTo ? (
        <div className="recovery-state" key="sent">
          <div role="status">
            <RecoveryHeading icon={CheckCircle} tone="success" title="Check your email">
              We sent a secure password reset link to <strong className="break-all">{sentTo}</strong>.
            </RecoveryHeading>
          </div>

          <section className="recovery-note">
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Shield size={16} aria-hidden="true" /> What’s next?
            </h2>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              <li>Check your inbox and spam folder.</li>
              <li>Open the secure reset link in the email.</li>
              <li>Create a new strong password.</li>
            </ol>
          </section>

          <p className="mt-4 text-center text-sm text-grey-600">
            Didn’t receive the email?{" "}
            <button
              type="button"
              className="font-semibold text-[#0b57d0] hover:underline"
              onClick={() => {
                setSentTo("");
                setEmail("");
              }}
            >
              Try another email address
            </button>
          </p>
        </div>
      ) : (
        <div className="recovery-state" key="request">
          <RecoveryHeading icon={Key} title="Forgot your password?">
            Enter your email address and we’ll send you a secure link to reset your password.
          </RecoveryHeading>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-semibold">Email address</label>
              <div className="relative">
                <Mail aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-grey-500" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  className="auth-field w-full py-3 pl-12 pr-4"
                  aria-invalid={invalidEmail || undefined}
                  aria-describedby={invalidEmail ? "recovery-email-error" : undefined}
                  required
                />
              </div>
              {error && <p className="recovery-error" id="recovery-email-error" role="alert">{error}</p>}
            </div>
            <button type="submit" className="auth-primary gap-2" disabled={isLoading}>
              {isLoading && <RefreshCw size={17} className="animate-spin" aria-hidden="true" />}
              {isLoading ? "Sending reset link…" : "Send reset link"}
            </button>
          </form>
        </div>
      )}

      <div className="mt-4 text-center">
        <Link className="app-text-button" href="/auth/login">
          <ArrowLeft size={16} aria-hidden="true" /> Back to sign in
        </Link>
      </div>
    </RecoveryLayout>
  );
}
