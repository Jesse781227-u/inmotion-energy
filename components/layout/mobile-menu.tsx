"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { mainNav } from "@/lib/data/navigation";
import { company } from "@/lib/data/company";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";

const ease = [0.16, 1, 0.3, 1] as const;

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    stop();
    const previous = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 100);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const root = document.getElementById("mobile-navigation");
        if (!root) return;
        const focusable = Array.from(
          root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
        ).filter((element) => element.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      start();
      previous?.focus?.();
    };
  }, [open, onClose, stop, start]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduced ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease }}
          className="fixed inset-0 z-[100] overflow-y-auto bg-ink lg:hidden"
        >
          <div className="flex min-h-[100dvh] flex-col">
            <div className="shell flex h-[72px] shrink-0 items-center justify-between">
              <Logo onClick={onClose} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-bone/10 text-bone"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile primary" className="shell flex-1 py-6">
              <ul>
                {mainNav.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={reduced ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + index * 0.04, duration: 0.6, ease }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="block py-2.5 font-display text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-bone"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className="mb-3">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="block py-2 text-base text-bone/70"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="shell flex shrink-0 flex-col gap-4 py-8">
              <ButtonLink href="/consultation" size="lg">
                Request a consultation
              </ButtonLink>
              <a href={`tel:${company.phoneHref}`} className="py-2 text-center text-bone/75">
                {company.phone}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
