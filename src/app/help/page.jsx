import Link from "next/link";
import { siteUrl } from "@/lib/site";

const support = "https://github.com/Growgle/Growgle-Frontend/issues";

export const metadata = {
  title: "Help Center",
  description: "Get help with Growgle accounts, saved roadmaps, service availability, and privacy questions.",
  alternates: { canonical: "/help" },
  openGraph: { url: siteUrl + "/help", title: "Growgle Help Center" },
};

export default function HelpPage() {
  return (
    <div className="workspace-page">
      <div className="workspace-container help-page">
        <header className="workspace-heading">
          <h1 className="page-title">Growgle Help Center</h1>
          <p className="page-description">Find help with your account, career tools, and service availability.</p>
        </header>
        <section className="help-panel" aria-labelledby="account-help">
          <h2 id="account-help">Account and profile</h2>
          <p>Open your profile to manage skills, experience, preferences, and your résumé. Use the password reset page if you have trouble signing in.</p>
          <div className="flex flex-wrap gap-3">
            <Link className="app-filled-button" href="/profile">Open profile</Link>
            <Link className="app-text-button" href="/auth/forgot-password">Reset password</Link>
          </div>
        </section>
        <section className="help-panel" aria-labelledby="availability">
          <h2 id="availability">Service availability</h2>
          <p>CareerPulse powers live jobs and AI career tools. GeoAI supplies global policy news. If a service is temporarily unavailable, Growgle displays a message on the affected page.</p>
          <p><a href="https://github.com/Growgle/Growgle-Frontend#readme">Check the current service note in the project README</a>.</p>
        </section>
        <section className="help-panel" aria-labelledby="privacy">
          <h2 id="privacy">Privacy information</h2>
          <p>Growgle uses information you add to your account and profile to provide its tools. You can review your profile details, preferences, and uploaded résumé from your account. Google Calendar and Tasks use permissions from the Google account you connect.</p>
          <p>For a privacy question or a copy of the project’s privacy policy, contact the Growgle team through the repository. Keep account details and résumé files out of public issues.</p>
        </section>
        <section className="help-panel" aria-labelledby="terms">
          <h2 id="terms">Terms of Service</h2>
          <p>Ask the Growgle team for the current terms that apply to your use of the app. Growgle provides career guidance and planning tools. Confirm job listings and application requirements with the employer.</p>
        </section>
        <section className="help-panel" aria-labelledby="report-a-problem">
          <h2 id="report-a-problem">Report a problem</h2>
          <p>Include the page you were using and what you expected to happen. Keep passwords and personal information out of your report.</p>
          <a href={support} className="app-text-button">Open Growgle support on GitHub</a>
        </section>
      </div>
    </div>
  );
}
