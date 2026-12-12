import Link from "next/link";
import { Github, Heart, Linkedin, Twitter } from "lucide-react";
import { siteUrl } from "@/lib/site";
import Brand from "./Brand";

const product = [
  { label: "Skills Assessment", href: "/profile" },
  { label: "Career Roadmap", href: "/roadmap" },
  { label: "Industry Trends", href: "/trends" },
  { label: "Dashboard", href: "/dashboard" },
];

const resources = [
  { label: "Documentation", href: "https://github.com/Growgle/Growgle-Frontend#readme" },
  { label: "Help Center", href: "/help" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const social = [
  { label: "Growgle on GitHub", href: "https://github.com/Growgle", icon: Github },
  { label: "Share Growgle on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(siteUrl)}`, icon: Linkedin },
  { label: "Share Growgle on X", href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(siteUrl)}`, icon: Twitter },
];

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="app-footer-inner">
        <div className="app-footer-grid">
          <div className="app-footer-brand">
            <Brand />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-grey-700">
              Empowering students and professionals with AI-driven career guidance,
              skill mapping, and personalized roadmaps for the future of work.
            </p>
            <div className="mt-4 flex gap-1">
              {social.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} aria-label={label} className="app-icon-button" target="_blank" rel="noopener noreferrer">
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {[["Product", product], ["Resources", resources]].map(([title, items]) => (
            <nav key={title} aria-label={title} className="app-footer-links">
              <h2>{title}</h2>
              <ul>
                {items.map(({ label, href }) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="app-footer-bottom">
          <p>© 2025 Growgle. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart size={15} className="text-red-600" aria-label="love" /> for the future workforce
          </p>
        </div>
      </div>
    </footer>
  );
}
