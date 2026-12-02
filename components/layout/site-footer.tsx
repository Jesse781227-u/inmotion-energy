import Link from "next/link";
import { company, companyAddressLines } from "@/lib/data/company";
import { footerNav } from "@/lib/data/navigation";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 pb-8 pt-10 text-bone sm:px-9 sm:pt-12">
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
        {footerNav.map((group, index) => (
          <div key={group.title} className="flex flex-col">
            <nav aria-label={group.title}>
              <h2 className="bg-bone px-2.5 py-1.5 text-sm leading-none text-ink">{group.title}</h2>
              <ul className="mt-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-[0.3rem] text-[0.95rem] leading-snug transition-colors hover:text-orange"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {index === footerNav.length - 1 && (
              <address className="mt-10 border-t border-bone/20 pt-5 text-[0.95rem] not-italic leading-relaxed lg:mt-auto">
                {companyAddressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            )}
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-y border-bone/20 py-3.5 lg:mt-16">
        <a href={`tel:${company.phoneHref}`} className="text-lg text-orange transition-colors hover:text-bone">
          {company.phone}
        </a>
        <dl className="flex flex-wrap gap-x-6 whitespace-nowrap text-[0.95rem]">
          {company.hours.map((entry) => (
            <div key={entry.days} className="flex gap-2">
              <dt>{entry.days}</dt>
              <dd>{entry.time}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div aria-hidden="true" className="border-b border-bone/20 py-[1.6vw] [container-type:inline-size]">
        <span
          data-wordmark
          className="-ml-[0.07em] block select-none whitespace-nowrap font-display text-[26.3cqw] font-bold leading-[0.86] tracking-[-0.045em]"
        >
          Inmotion
        </span>
      </div>

      <div className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-1 text-bone/60">
        <p>{company.name}</p>
        <p>© {new Date().getFullYear()} Inmotion Energy</p>
      </div>
    </footer>
  );
}
