"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, X } from "lucide-react";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import { cn } from "@/lib/utils";

export function EnquiryTray() {
  const { items, count, trayOpen, setTrayOpen, removeItem, updateItem, clear } = useEnquiry();
  const pathname = usePathname();
  const reduced = useReducedMotion();

  if (pathname === "/equipment/quote" || count === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[80] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {trayOpen && (
          <motion.div
            id="enquiry-tray"
            initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-[min(22rem,calc(100vw-2rem))] border border-bone/20 bg-ink-soft shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center justify-between border-b border-bone/10 px-4 py-3">
              <p className="text-sm text-bone/60">
                Enquiry list · {count}
              </p>
              <button
                type="button"
                onClick={() => setTrayOpen(false)}
                aria-label="Close enquiry list"
                className="p-1 text-bone/65 transition-colors hover:text-bone"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="max-h-[45vh] divide-y divide-bone/10 overflow-y-auto">
              {items.map((item) => (
                <li key={item.slug} className="flex items-start gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-base text-bone">{item.name}</p>
                    <label className="mt-2 flex items-center gap-2">
                      <span className="text-sm text-bone/60">
                        Qty
                      </span>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={item.quantity}
                        onChange={(event) =>
                          updateItem(item.slug, { quantity: event.target.value })
                        }
                        aria-label={`Quantity for ${item.name}`}
                        className="w-14 border border-bone/15 bg-transparent px-1.5 py-1 text-sm text-bone focus:border-orange focus:outline-none"
                      />
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    aria-label={`Remove ${item.name} from enquiry`}
                    className="mt-0.5 p-1 text-bone/60 transition-colors hover:text-crimson"
                  >
                    <Minus aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="border-t border-bone/10 p-4">
              <Link
                href="/equipment/quote"
                className="rounded-full group flex items-center justify-between bg-orange px-4 py-3 text-sm text-ink transition-colors hover:bg-bone"
              >
                Continue to quotation
                
              </Link>
              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={clear}
                  className="text-sm text-bone/60 transition-colors hover:text-bone"
                >
                  Clear list
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setTrayOpen(!trayOpen)}
        aria-expanded={trayOpen}
        aria-controls="enquiry-tray"
        className={cn(
          "group flex items-center gap-3 border border-bone/25 bg-ink/95 px-4 py-3 shadow-[0_15px_40px_rgba(0,0,0,0.5)] backdrop-blur transition-colors hover:border-orange",
        )}
      >
        <span className="flex h-5 w-5 items-center justify-center bg-orange text-sm font-bold text-ink">
          {count}
        </span>
        <span className="text-sm text-bone">
          Enquiry list
        </span>
      </button>
    </div>
  );
}
