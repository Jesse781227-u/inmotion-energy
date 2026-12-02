"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { mainNav } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";
import { MobileMenu } from "@/components/layout/mobile-menu";

const ease = [0.16, 1, 0.3, 1] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(value > 32);
    if (Math.abs(value - previous) > 4) setHidden(value > previous && value > 400);
  });

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    pathname.startsWith(href) ||
    Boolean(mainNav.find((item) => item.href === href)?.children?.some((child) => pathname.startsWith(child.href)));
  const marked = hovered ?? mainNav.find((item) => item.href !== "/" && isActive(item.href))?.href;

  return (
    <>
      <motion.header
        animate={{ y: hidden && !openMenu && !reduced ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease }}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-colors duration-500",
          scrolled ? "bg-ink/90 backdrop-blur-lg" : "bg-transparent",
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Logo />
          <nav
            aria-label="Primary"
            className="hidden items-center lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {mainNav
              .filter((item) => item.href !== "/")
              .map((item) => (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={() => {
                    setHovered(item.href);
                    setOpenMenu(item.children ? item.href : null);
                  }}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  {marked === item.href && (
                    <motion.span
                      layoutId="nav-mark"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-bone/10"
                    />
                  )}
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative whitespace-nowrap py-2.5 pl-4 text-[0.95rem] text-bone",
                      item.children ? "pr-1" : "pr-4",
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-label={`Show pages under ${item.label}`}
                      aria-expanded={openMenu === item.href}
                      aria-controls={`menu${item.href.replace(/\//g, "-")}`}
                      onClick={() => setOpenMenu((open) => (open === item.href ? null : item.href))}
                      className="relative py-2.5 pl-1 pr-3 text-bone/70"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={cn("h-4 w-4 transition-transform duration-300", openMenu === item.href && "rotate-180")}
                      />
                    </button>
                  )}

                  {item.children && (
                    <AnimatePresence>
                      {openMenu === item.href && (
                        <motion.div
                          id={`menu${item.href.replace(/\//g, "-")}`}
                          initial={reduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.25, ease }}
                          className="absolute left-0 top-full w-[26rem] origin-top-left pt-3"
                        >
                          <div className="rounded-2xl bg-ink-raised p-2 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="block rounded-xl px-4 py-3.5 transition-colors hover:bg-bone/[0.07]"
                              >
                                <span className="block font-medium text-bone">{child.label}</span>
                                <span className="mt-0.5 block text-sm leading-relaxed text-bone/65">
                                  {child.description}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden whitespace-nowrap md:block lg:hidden xl:block">
              <ButtonLink href="/consultation" variant="secondary">
                Request a consultation
              </ButtonLink>
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] rounded-full bg-bone/10 lg:hidden"
            >
              <span className="h-[1.5px] w-5 bg-bone" />
              <span className="h-[1.5px] w-5 bg-bone" />
            </button>
          </div>
        </div>
      </motion.header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
