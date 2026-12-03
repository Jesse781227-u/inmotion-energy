import { company } from "@/lib/data/company";

const address = `${company.address.line1}, ${company.address.line2}, ${company.address.city}, Nigeria`;

/** The office on Google Maps. */
export function LocationMap() {
  return (
    <div className="overflow-hidden border border-charcoal/15 bg-[#E7ECEC]">
      <iframe
        title={`Map showing ${address}`}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`}
        className="block aspect-[4/3] w-full border-0 sm:aspect-[16/10]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block border-t border-charcoal/15 px-5 py-4 text-sm font-medium text-charcoal transition-colors hover:text-crimson"
      >
        Open in Google Maps
      </a>
    </div>
  );
}
