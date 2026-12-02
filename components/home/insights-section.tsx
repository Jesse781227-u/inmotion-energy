"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { articles } from "@/lib/data/articles";
import { SectionHeader } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function InsightsSection() {
  const list = articles.filter((article) => article.featured).slice(0, 4);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 });
  const rotate = useTransform(useVelocity(springX), [-1800, 1800], [-9, 9], { clamp: true });

  return (
    <section className="bg-ink py-section">
      <div className="shell">
        <SectionHeader title="Insights" action={<TextLink href="/insights">All insights</TextLink>} />
        <ul
          className="rail relative mt-10 lg:mt-12 lg:!block"
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            x.set(event.clientX - box.left);
            y.set(event.clientY - box.top);
          }}
          onPointerLeave={() => setActive(null)}
        >
          {list.map((article, index) => (
            <li key={article.slug} onPointerEnter={() => setActive(index)}>
              <Link
                href={`/insights/${article.slug}`}
                className="grid gap-4 lg:grid-cols-12 lg:items-baseline lg:border-t lg:border-bone/15 lg:py-9"
              >
                <div className="relative aspect-[4/3] overflow-hidden lg:hidden">
                  <Image src={article.image} alt="" fill sizes="80vw" className="object-cover" />
                </div>
                <motion.h3
                  animate={{ x: active === index ? 14 : 0, opacity: active === null || active === index ? 1 : 0.4 }}
                  transition={{ duration: 0.5, ease }}
                  className="font-display text-display-sm font-medium text-bone lg:col-span-9"
                >
                  {article.title}
                </motion.h3>
                <p className="text-[0.95rem] text-bone/65 lg:col-span-3 lg:text-right">
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                </p>
              </Link>
            </li>
          ))}

          <AnimatePresence>
            {active !== null && (
              <motion.div
                aria-hidden="true"
                style={{ x: springX, y: springY, rotate }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.4, ease }}
                className="pointer-events-none absolute left-0 top-0 z-10 -mt-[8rem] ml-10 hidden h-64 w-[22rem] overflow-hidden rounded-xl lg:block"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={list[active].slug}
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0% 0 0 0)" }}
                    exit={{ opacity: 0.999 }}
                    transition={{ duration: 0.55, ease }}
                    className="absolute inset-0"
                  >
                    <Image src={list[active].image} alt="" fill sizes="22rem" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
