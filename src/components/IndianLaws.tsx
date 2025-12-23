import React, { useState } from "react";

type Props = {
  aqi?: number | null;
};

const getCategory = (aqi?: number | null) => {
  if (aqi == null) return "Unknown";
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderate";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very Poor";
  return "Severe";
};

const categoryStyles: Record<
  string,
  { bg: string; text: string; ring?: string; icon: React.ReactNode }
> = {
  Unknown: {
    bg: "bg-gray-100",
    text: "text-gray-800",
    icon: (
      <svg
        className="w-6 h-6 text-gray-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M13 16h-1v-4h-1m1-4h.01M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z"
        />
      </svg>
    ),
  },
  Good: {
    bg: "bg-green-50",
    text: "text-green-800",
    icon: (
      <svg
        className="w-6 h-6 text-green-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 13l4 4L19 7"
        />
      </svg>
    ),
  },
  Satisfactory: {
    bg: "bg-lime-50",
    text: "text-lime-800",
    icon: (
      <svg
        className="w-6 h-6 text-lime-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3"
        />
      </svg>
    ),
  },
  Moderate: {
    bg: "bg-yellow-50",
    text: "text-yellow-800",
    icon: (
      <svg
        className="w-6 h-6 text-yellow-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3"
        />
      </svg>
    ),
  },
  Poor: {
    bg: "bg-orange-50",
    text: "text-orange-800",
    icon: (
      <svg
        className="w-6 h-6 text-orange-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 16h-1v-4h-1m1-4h.01"
        />
      </svg>
    ),
  },
  "Very Poor": {
    bg: "bg-rose-50",
    text: "text-rose-800",
    icon: (
      <svg
        className="w-6 h-6 text-rose-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3"
        />
      </svg>
    ),
  },
  Severe: {
    bg: "bg-red-50",
    text: "text-red-800",
    icon: (
      <svg
        className="w-6 h-6 text-red-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v4m0 4h.01"
        />
      </svg>
    ),
  },
};

const lawsByCategory: Record<
  string,
  { title: string; bullets: string[]; note?: string }
> = {
  Unknown: {
    title: "Air quality information",
    bullets: [
      "AQI not available — follow advisories from CPCB / your State Pollution Control Board.",
      "Check local municipal orders and emergency notifications for your area.",
    ],
  },
  Good: {
    title: "Good (0–50) — Routine rules",
    bullets: [
      "National Clean Air Programme (NCAP) — long-term emission reduction & monitoring targets for cities.",
      "Air (Prevention & Control of Pollution) Act, 1981 — baseline legal framework enforced by SPCBs/CPCB.",
      "Environment (Protection) Act, 1986 — supports standards and prevention measures.",
      "Motor Vehicles Act / Central Motor Vehicle Rules — emission standards (Bharat Stage) for on-road sources.",
      "Citizens: normal outdoor activity; adopt low-emission practices (use public transport, reduce open burning).",
    ],
  },
  Satisfactory: {
    title: "Satisfactory (51–100) — Continue standard measures",
    bullets: [
      "NCAP & SPCB measures remain relevant; routine inspections of industries and construction dust control.",
      "Municipal measures: street sweeping, water-spraying for dust, and solid-waste collection enforcement.",
      "Public bodies: ensure timely monitoring and reporting to CPCB dashboards.",
      "Citizens: sensitive groups may limit prolonged outdoor exertion; follow local advisories.",
    ],
  },
  Moderate: {
    title: "Moderate (101–200) — Increased precautions",
    bullets: [
      "CPCB/SPCB advisories and targeted local mitigation measures may be issued (e.g., control open burning).",
      "Graded Response Action Plan (GRAP) stages may begin for NCR/other notified areas.",
      "Local authorities: dust suppression at construction sites (C&D rules), restrict hot-mix asphalt during peak hours.",
      "Industries: ensure emission limits under Air Act and Environment Protection Act; implement stack monitoring / CEMS where mandated.",
      "Citizens: reduce heavy outdoor exertion; vulnerable people consider masks (N95/FFP2).",
    ],
  },
  Poor: {
    title: "Poor (201–300) — Stronger actions & GRAP triggers (NCR)",
    bullets: [
      "GRAP triggers stronger measures: suspension/restriction of construction activity, closure of demolition works, regulation of industrial operations.",
      "State governments / municipal corporations may impose odd–even driving, restrict truck movement, or temporarily ban certain activities.",
      "Enforcement via CPCB/SPCB directions, possible show-cause notices and fines under Air Act/EP Act.",
      "Public health measures: advisories on school outdoor activities, guidance for healthcare facilities.",
      "Citizens: avoid outdoor exercise; use certified high-filtration masks when necessary.",
    ],
  },
  "Very Poor": {
    title: "Very Poor (301–400) — Emergency measures",
    bullets: [
      "Authorities may implement strict GRAP stages: school closures, remote working advisories, suspension of polluting activities.",
      "National Green Tribunal (NGT) and courts may issue directions to states/municipalities for immediate action.",
      "State governments can invoke disaster or emergency powers to coordinate large-scale response.",
      "Firecracker/pyrotechnics bans and temporary restrictions on biomass/open burning in many jurisdictions.",
      "Citizens: stay indoors, use air purifiers where available; follow official instructions on movement and activities.",
    ],
  },
  Severe: {
    title: "Severe (401+) — Highest alert",
    bullets: [
      "Full-scale emergency response by state/local governments; major activity restrictions (industrial shutdowns, transport curbs).",
      "CPCB/SPCB coordination for immediate emission reductions and continuous monitoring; legal action under Air Act/EP Act for non-compliance.",
      "Mandatory implementation of contingency measures (e.g., CEMS reporting, closure of major emission sources) and intensified traffic management.",
      "Local bodies may issue binding orders with penalties and prosecution; affected citizens should follow all official orders.",
      "Citizens: avoid all outdoor activity; follow government advisories and health department instructions closely.",
    ],
    note:
      "This summary highlights common legal frameworks and typical actions. For binding orders consult CPCB/SPCB notifications, official gazettes, and local government orders.",
  },
};

export default function IndianLaws({ aqi }: Props) {
  const [expanded, setExpanded] = useState(true);
  const [copied, setCopied] = useState(false);

  const category = getCategory(aqi);
  const info = lawsByCategory[category] || lawsByCategory.Unknown;
  const styles = categoryStyles[category] || categoryStyles.Unknown;

  const handleCopy = async () => {
    const text = `AQI: ${aqi ?? "N/A"} — ${category}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-white/60 to-white/40 dark:from-slate-900/60 dark:to-slate-900/40 p-4 shadow-md">
        <div className="flex items-start gap-4">
          <div
            className={`p-3 rounded-lg ${styles.bg} flex items-center justify-center`}
            aria-hidden
          >
            {styles.icon}
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className={`text-lg font-semibold ${styles.text}`}>
                    {info.title}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-2 px-2 py-0.5 rounded-full text-xs font-medium ${styles.bg} ${styles.text} ring-1 ring-inset ring-slate-100 dark:ring-slate-800`}
                    title={`Category: ${category}`}
                  >
                    {category}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {aqi != null
                    ? `AQI ${aqi} — ${category}`
                    : "AQI not yet available for the selected location."}
                </p>
              </div>

              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={() => setExpanded((s) => !s)}
                  className="inline-flex items-center gap-2 rounded-md px-3 py-1 text-sm bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border"
                >
                  {expanded ? "Hide details" : "Show details"}
                </button>

                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-md px-3 py-1 text-sm bg-primary text-white"
                  aria-label="Copy AQI"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {expanded && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <ul className="space-y-2">
                    {info.bullets.map((b, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="mt-1 text-slate-400">
                          <svg
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                          >
                            <path
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </span>
                        <p className="text-sm text-foreground">{b}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2">
                    Official resources
                  </h4>
                  <ul className="text-sm space-y-2">
                    <li>
                      <a
                        href="https://cpcb.nic.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Central Pollution Control Board (CPCB)
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://prana.cpcb.gov.in/#/home"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        National Clean Air Programme (NCAP)
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.india.gov.in/spotlight/environment-protection-act-1986"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Environment (Protection) Act, 1986 — overview
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://cpcb.nic.in/air-pollution/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        GRAP (Graded Response Action Plan) — CPCB
                      </a>
                    </li>
                  </ul>

                  <p className="mt-4 text-xs text-muted-foreground">
                    
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}