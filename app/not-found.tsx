import Link from "next/link";
import { LogoMark } from "@/components/ui/logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink py-24">
      <div className="shell relative grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-4">
            <LogoMark className="h-10 w-10" />
          </div>
          <h1 className="display mt-8 text-display-xl text-bone">
            Page not found
          </h1>
          <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-bone/65">
            The page may have moved, or the address may be incomplete.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-full group inline-flex items-center gap-3 bg-orange px-5 py-4 text-sm text-ink transition-colors hover:bg-bone"
            >
              Return home
              
            </Link>
            <Link
              href="/equipment"
              className="rounded-full inline-flex items-center gap-3 border border-bone/25 px-5 py-4 text-sm text-bone transition-colors hover:border-bone"
            >
              Equipment catalogue
            </Link>
          </div>
        </div>
        <div className="hidden border-l border-bone/15 pl-8 lg:col-span-4 lg:block">
          <ul className="mt-5 space-y-3">
            {[
              { label: "What we do", href: "/what-we-do" },
              { label: "Projects", href: "/projects" },
              { label: "Insights", href: "/insights" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center justify-between border-b border-bone/10 pb-3 text-base text-bone/65 transition-colors hover:text-orange"
                >
                  {link.label}
                  
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
