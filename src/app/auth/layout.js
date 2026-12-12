import Link from "next/link";
import { MotionConfig } from "framer-motion";
import Brand from "@/components/layout/Brand";

export const metadata = {
  title: "Your Growgle account",
  description: "Sign in to Growgle, create an account, or reset your password.",
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }) {
  return (
    <div className="auth-viewport">
      <div className="auth-chrome">
        <Brand priority />
        <Link href="/help" className="app-text-button">Help Center</Link>
      </div>
      <div className="auth-main">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </div>
      <div className="auth-chrome auth-chrome-bottom">
        <Link href="/help">Help</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </div>
    </div>
  );
}
