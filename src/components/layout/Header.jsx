"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Briefcase, ChevronDown, LayoutDashboard, LogOut, Map, Menu, Target, TrendingUp, User, UserCircle, X } from "lucide-react";
import { checkAuth } from "../AuthGuard";
import Brand from "./Brand";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Explore", href: "/explore", icon: Target },
  { name: "Careers", href: "/careers", icon: Briefcase },
  { name: "Roadmap", href: "/roadmap", icon: Map },
  { name: "Trends", href: "/trends", icon: TrendingUp },
];

export default function Header({ name, email }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const account = useRef(null);

  useEffect(() => {
    let active = true;
    checkAuth().then((authenticated) => { if (active) setIsAuth(authenticated); });
    return () => { active = false; };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen && !accountOpen) return;
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setAccountOpen(false);
        setMobileOpen(false);
      }
    }
    function closeAccount(event) {
      if (!account.current?.contains(event.target)) setAccountOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeAccount);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeAccount);
    };
  }, [mobileOpen, accountOpen]);

  function signOut() {
    localStorage.removeItem("accessToken");
    setIsAuth(false);
    setAccountOpen(false);
    setMobileOpen(false);
    router.push("/");
  }

  function links(close) {
    return navigation.map(({ name: label, href, icon: Icon }) => {
      const selected = pathname === href || (href === "/roadmap" && pathname === "/courseroadmap");
      return (
        <Link key={href} href={href} aria-current={selected ? "page" : undefined} className="app-nav-link" onClick={close}>
          <Icon size={17} aria-hidden="true" />
          {label}
        </Link>
      );
    });
  }

  return (
    <header className="app-header">
      <a href="#main-content" className="app-skip-link">Skip to content</a>
      <div className="app-header-inner">
        <Brand priority />
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links()}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {isAuth ? (
            <div ref={account} className="relative hidden lg:block">
              <button
                type="button"
                className="app-account-button"
                aria-label="Account menu"
                aria-expanded={accountOpen}
                aria-controls="desktop-account"
                onClick={() => setAccountOpen((value) => !value)}
              >
                <span className="app-avatar">
                  {name?.trim() ? name.trim().charAt(0).toUpperCase() : <UserCircle size={20} aria-hidden="true" />}
                </span>
                <ChevronDown size={14} aria-hidden="true" className={accountOpen ? "rotate-180" : ""} />
              </button>
              {accountOpen && (
                <div id="desktop-account" className="app-account-menu">
                  {(name || email) && (
                    <div className="border-b border-grey-200 px-4 py-3">
                      {name && <p className="break-words text-sm font-medium text-grey-900">{name}</p>}
                      {email && <p className="break-all text-xs text-grey-600">{email}</p>}
                    </div>
                  )}
                  <Link href="/profile" className="app-menu-item" onClick={() => setAccountOpen(false)}>
                    <User size={16} aria-hidden="true" /> View Profile
                  </Link>
                  <button type="button" className="app-menu-item" onClick={signOut}>
                    <LogOut size={16} aria-hidden="true" /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/auth/login" className="app-filled-button">Sign in</Link>
          )}

          <button
            type="button"
            className="app-icon-button lg:hidden"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="app-mobile-nav lg:hidden">
          {links(() => setMobileOpen(false))}
          {isAuth && (
            <div className="mt-2 space-y-1 border-t border-grey-200 pt-2">
              <Link href="/profile" className="app-nav-link" onClick={() => setMobileOpen(false)}>
                <User size={17} aria-hidden="true" /> Profile
              </Link>
              <button type="button" className="app-nav-link w-full" onClick={signOut}>
                <LogOut size={17} aria-hidden="true" /> Sign out
              </button>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
