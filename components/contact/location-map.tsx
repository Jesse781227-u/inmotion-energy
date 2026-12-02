import { company } from "@/lib/data/company";

export function LocationMap() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${company.coordinates.lat},${company.coordinates.lng}`;

  return (
    <div className="border border-charcoal/15 bg-[#E7ECEC]">
      <div className="relative">
        <svg
          viewBox="0 0 760 440"
          className="h-auto w-full"
          role="img"
          aria-label="Illustrative location diagram showing the Inmotion Energy office at 33 Kumasi Crescent, Wuse 2, Abuja."
        >
          <rect width="760" height="440" fill="#E7ECEC" />
          <g fill="#D6DEDE" stroke="#C4CECE" strokeWidth="1">
            <rect x="60" y="54" width="130" height="86" />
            <rect x="226" y="54" width="94" height="58" />
            <rect x="354" y="48" width="152" height="92" />
            <rect x="546" y="58" width="116" height="82" />
            <rect x="88" y="196" width="112" height="66" />
            <rect x="238" y="184" width="78" height="78" />
            <rect x="356" y="190" width="130" height="64" />
            <rect x="536" y="186" width="128" height="72" />
            <rect x="74" y="312" width="140" height="76" />
            <rect x="250" y="318" width="116" height="70" />
            <rect x="414" y="312" width="104" height="76" />
            <rect x="556" y="314" width="110" height="74" />
          </g>
          <g stroke="#FFFFFF" strokeWidth="18" strokeLinecap="square" fill="none">
            <path d="M0 166 H760" />
            <path d="M204 0 V440" />
            <path d="M516 0 V440" />
            <path d="M0 292 H760" />
          </g>
          <g fill="#4A5D65" fontSize="12">
            <text x="24" y="158">Kumasi Crescent</text>
            <text x="20" y="284">Wuse 2 access road</text>
            <text x="212" y="30" transform="rotate(90 212 30)">
              Aminu Kano Crescent
            </text>
          </g>
          <g>
            <circle cx="366" cy="238" r="46" fill="rgba(249,115,22,0.1)" />
            <circle cx="366" cy="238" r="28" fill="rgba(249,115,22,0.18)" />
            <circle cx="366" cy="238" r="14" fill="none" stroke="#F97316" strokeWidth="1.4" />
            <circle cx="366" cy="238" r="4.5" fill="#F97316" />
            </g>
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/15 px-4 py-3">
        <p className="text-sm text-charcoal/75">33 Kumasi Crescent, Wuse 2</p>
        <a
          href={mapsHref}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 text-sm text-charcoal/70 transition-colors hover:text-crimson"
        >
          Open in Google Maps
          
        </a>
      </div>
    </div>
  );
}

