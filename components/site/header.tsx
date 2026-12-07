"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { SearchEntry } from "@/lib/content/types";
import { mainNav, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";
import { SearchOverlay } from "@/components/site/search-overlay";
import { ChevronDown, Close, Menu, Search } from "@/components/ui/icons";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ entries }: { entries: SearchEntry[] }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const closeAll = useCallback(() => {
    setSearchOpen(false);
    setMobileOpen(false);
    setOpenGroup(null);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "/" && !typing) {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        closeAll();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeAll]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  // Build the label from parts rather than a formatted string: Node and
  // Chromium disagree about the comma in en-GB's long date, which otherwise
  // causes a hydration mismatch on every page.
  const today = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/London",
  })
    .formatToParts(new Date("2026-12-07T12:00:00Z"))
    .filter((part) => part.type !== "literal")
    .map((part) => part.value)
    .join(" ");

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-50 border-b bg-paper/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "border-line shadow-[0_8px_30px_-24px_rgba(18,19,22,0.5)]" : "border-line/70"
        }`}
      >
        <div className="hidden border-b border-line/70 md:block">
          <div className="shell flex h-8 items-center justify-between">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-graphite">
              {site.tagline}
            </p>
            <div className="flex items-center gap-4">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-graphite">
                Independent UK motoring publication
              </p>
              <span className="h-3 w-px bg-line" aria-hidden />
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-graphite">
                {today}
              </p>
            </div>
          </div>
        </div>

        <div className="shell flex h-[68px] items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Logo />
            <nav aria-label="Main navigation" className="hidden lg:block">
              <ul className="flex items-center gap-7">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  if (!item.children) {
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="nav-link"
                          data-active={active}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }
                  return (
                    <li
                      key={item.href}
                      className="group relative"
                      onMouseEnter={() => setOpenGroup(item.label)}
                      onMouseLeave={() => setOpenGroup(null)}
                    >
                      <Link
                        href={item.href}
                        className="nav-link gap-1.5"
                        data-active={active}
                        aria-current={active ? "page" : undefined}
                        aria-expanded={openGroup === item.label}
                      >
                        {item.label}
                        <ChevronDown
                          className={`mt-0.5 text-graphite transition-transform duration-200 ${
                            openGroup === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </Link>
                      <div
                        className={`absolute left-1/2 top-full z-50 w-[320px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                          openGroup === item.label
                            ? "visible translate-y-0 opacity-100"
                            : "invisible -translate-y-1 opacity-0 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
                        }`}
                      >
                        <div className="border border-line bg-paper p-2 shadow-lift">
                          <ul>
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className="block px-3 py-2.5 transition-colors hover:bg-paper-deep"
                                  onClick={() => setOpenGroup(null)}
                                >
                                  <span className="block text-sm font-medium text-ink">
                                    {child.label}
                                  </span>
                                  {child.description ? (
                                    <span className="mt-0.5 block text-xs text-graphite">
                                      {child.description}
                                    </span>
                                  ) : null}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group inline-flex items-center gap-2 border border-ink/15 px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper sm:px-3.5"
              aria-label="Open search"
            >
              <Search />
              <span className="hidden sm:inline">Search</span>
              <kbd className="ml-1 hidden border border-current px-1 py-0.5 font-mono text-[0.5625rem] uppercase tracking-wider opacity-50 lg:inline">
                /
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-ink lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <SearchOverlay
        entries={entries}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      {mobileOpen ? (
        <div className="fixed inset-0 z-[80] flex flex-col bg-paper lg:hidden">
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-line px-5">
            <Logo compact />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center text-ink"
              aria-label="Close menu"
            >
              <Close />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="mb-6 flex w-full items-center gap-3 border border-ink/15 px-4 py-3.5 text-left text-sm text-graphite"
            >
              <Search /> Search reviews, guides and tools
            </button>
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-line">
                {mainNav.map((item) => (
                  <li key={item.href} className="py-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className={`py-3 text-[1.35rem] font-semibold tracking-[-0.02em] ${
                          isActive(pathname, item.href) ? "text-accent" : "text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </div>
                    {item.children ? (
                      <ul className="mb-3 ml-1 space-y-2 border-l border-line pl-4">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block py-1 text-sm text-graphite hover:text-ink"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 border-t border-line pt-6">
              <p className="eyebrow mb-3">Direct</p>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                <li>
                  <Link href="/electric-vehicles" className="block py-1 text-ink">
                    EV Centre
                  </Link>
                </li>
                <li>
                  <Link href="/car-rental" className="block py-1 text-ink">
                    Car Rental
                  </Link>
                </li>
                <li>
                  <Link href="/car-finance" className="block py-1 text-ink">
                    Finance & Savings
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="block py-1 text-ink">
                    About us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="shrink-0 border-t border-line px-5 py-4">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-graphite">
              {site.tagline}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
