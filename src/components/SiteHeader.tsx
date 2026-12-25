"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { NAV_ITEMS } from "@/lib/navigation";
import { SampleDataBanner } from "@/components/SampleDataBanner";

export function SiteHeader() {
  const pathname = usePathname();
  const menuId = useId();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule-strong)] bg-[var(--paper)]/95 backdrop-blur-sm">
      <SampleDataBanner />
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="group inline-flex min-h-11 items-center gap-2.5 text-[var(--ink)] no-underline"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 28 28"
            className="size-7 shrink-0"
            fill="none"
          >
            <rect
              x="1"
              y="1"
              width="26"
              height="26"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M5 19.5C9.5 16.5 13 21.5 18 18C20.5 16.2 22 15.5 23 16"
              stroke="var(--deep-green)"
              strokeWidth="1.25"
            />
            <path
              d="M14 5.5C11.5 5.5 9.5 7.5 9.5 10C9.5 13.4 14 18.2 14 18.2C14 18.2 18.5 13.4 18.5 10C18.5 7.5 16.5 5.5 14 5.5Z"
              fill="var(--signal-orange)"
              stroke="var(--ink)"
              strokeWidth="1.25"
            />
            <circle cx="14" cy="10" r="1.6" fill="var(--paper)" />
          </svg>
          <span className="flex flex-col">
            <span className="font-serif text-xl leading-none font-semibold tracking-tight">
              PinProof
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[var(--ink-muted)] uppercase">
              Under the Brochure
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="relative flex items-center">
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-3 py-2 font-mono text-xs font-medium tracking-wider text-[var(--ink)] uppercase md:hidden"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg
              aria-hidden="true"
              className="size-4"
              viewBox="0 0 16 16"
              fill="none"
            >
              {mobileOpen ? (
                <path
                  d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>

          <ul
            id={menuId}
            className={`${
              mobileOpen ? "flex" : "hidden"
            } absolute top-full right-0 z-50 mt-2 w-60 flex-col gap-1 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-2 shadow-lg md:static md:mt-0 md:flex md:w-auto md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-10 w-full items-center justify-between gap-2 rounded-[2px] px-3 py-1.5 text-sm font-medium transition-colors md:w-auto ${
                      isCurrent
                        ? "border-l-2 border-[var(--signal-orange)] bg-[var(--paper-recessed)] font-semibold text-[var(--ink)] md:border-b-2 md:border-l-0 md:bg-transparent"
                        : "text-[var(--ink-muted)] hover:bg-[var(--paper-recessed)]/60 hover:text-[var(--ink)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-[var(--signal-orange)] md:hidden"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
