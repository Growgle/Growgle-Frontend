"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle, Key, Lock, RefreshCw, Shield } from "lucide-react";
import RecoveryLayout, { RecoveryHeading } from "@/components/auth/RecoveryLayout";
import { resetPassword, verifyTokenForgot } from "@/lib/services/authApi";

function PasswordLoading() {
  return (
    <div className="flex min-h-40 flex-col items-center justify-center gap-3 text-grey-600" role="status">
      <RefreshCw size={24} className="animate-spin text-[#0b57d0]" aria-hidden="true" />
      Checking your reset link…
    </div>
  );
}

function SetPasswordContent() {
  const token = useSearchParams().get("token");
  const [verifiedToken, setVerifiedToken] = useState(null);
  const [linkError, setLinkError] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submittedToken, setSubmittedToken] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState(null);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    verifyTokenForgot(token)
      .then(() => {
        if (!cancelled) {
          setLinkError(null);
          setVerifiedToken(token);
        }
      })
      .catch((err) => {
        if (!cancelled) setLinkError({ token, message: err.message });
      });
    return () => { cancelled = true; };
  }, [token]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isLoading) return;

    setError("");
    setInvalidField(null);
    if (password.length < 8) {
      setInvalidField("password");
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setInvalidField("confirmPassword");
      setError("Passwords do not match.");
      return;
    }
    setIsLoading(true);
    try {
      await resetPassword({ newPassword: password }, token);
      setSubmittedToken(token);
    } catch (err) {
      setError(err.message || "Failed to set password.");
    } finally {
      setIsLoading(false);
    }
  }

  if (!token || linkError?.token === token) {
    return (
      <div className="recovery-state text-center">
        <RecoveryHeading icon={Shield} tone="error" title="Invalid or expired link">
          {linkError?.message || "Request a new password reset link to secure your account."}
        </RecoveryHeading>
        <Link className="app-filled-button" href="/auth/forgot-password">Request a new link</Link>
        <div className="mt-2">
          <Link className="app-text-button" href="/auth/login">Back to sign in</Link>
        </div>
      </div>
    );
  }

  if (verifiedToken !== token) return <PasswordLoading />;

  if (submittedToken === token) {
    return (
      <div className="recovery-state text-center" key="updated">
        <div role="status">
          <RecoveryHeading icon={CheckCircle} tone="success" title="Password set successfully">
            Your password has been updated. You can now sign in with your new password.
          </RecoveryHeading>
        </div>
        <section className="recovery-note text-left">
          <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <Shield size={16} aria-hidden="true" /> Security tip
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            <li>Use a strong, unique password.</li>
            <li>Never share your password with anyone.</li>
          </ul>
        </section>
        <Link className="app-filled-button mt-5" href="/auth/login">Back to sign in</Link>
        <p className="mt-3 text-sm text-grey-600">
          Want to set a different password?{" "}
          <Link className="font-semibold text-[#0b57d0] hover:underline" href="/auth/forgot-password">Request a new link</Link>
        </p>
      </div>
    );
  }

  const fields = [
    { id: "password", label: "New password", placeholder: "Enter new password", value: password, onChange: setPassword },
    { id: "confirmPassword", label: "Confirm password", placeholder: "Confirm new password", value: confirmPassword, onChange: setConfirmPassword },
  ];

  return (
    <div className="recovery-state" key="set-password">
      <RecoveryHeading icon={Lock} title="Set your new password">
        Enter and confirm your new password to secure your account.
      </RecoveryHeading>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {fields.map(({ id, label, placeholder, value, onChange }) => (
          <div className="space-y-1.5" key={id}>
            <label htmlFor={id} className="block text-sm font-semibold">{label}</label>
            <div className="relative">
              <Key aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-grey-500" />
              <input
                type="password"
                id={id}
                name={id}
                value={value}
                autoComplete="new-password"
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="auth-field w-full py-3 pl-12 pr-4"
                aria-invalid={invalidField === id || undefined}
                aria-describedby={invalidField === id ? "recovery-password-error" : undefined}
                required
              />
            </div>
            {invalidField === id && <p className="recovery-error" id="recovery-password-error" role="alert">{error}</p>}
          </div>
        ))}

        {error && !invalidField && <p className="recovery-error" role="alert">{error}</p>}
        <button type="submit" className="auth-primary gap-2" disabled={isLoading}>
          {isLoading && <RefreshCw size={17} className="animate-spin" aria-hidden="true" />}
          {isLoading ? "Setting password…" : "Set password"}
        </button>
      </form>

      <div className="mt-4 text-center">
        <Link className="app-text-button" href="/auth/login">
          <ArrowLeft size={16} aria-hidden="true" /> Back to sign in
        </Link>
      </div>
    </div>
  );
}

export default function SetPasswordPage() {
  return (
    <RecoveryLayout>
      <Suspense fallback={<PasswordLoading />}>
        <SetPasswordContent />
      </Suspense>
    </RecoveryLayout>
  );
}
