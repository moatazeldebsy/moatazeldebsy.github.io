export interface PEEvent {
  name: string;
  date: string; // human-readable
  isoDate: string; // YYYY-MM-DD for sorting
  location: string;
  region: "Europe" | "North America" | "Asia" | "Global / Online";
  format: "In-person" | "Virtual" | "Hybrid";
  cfpDeadline?: string;
  url: string;
  description: string;
}

export const events: PEEvent[] = [
  {
    name: "PlatformCon 2026",
    date: "Jun 8–12, 2026",
    isoDate: "2026-06-08",
    location: "Online + London",
    region: "Global / Online",
    format: "Hybrid",
    cfpDeadline: "Feb 2026",
    url: "https://platformcon.com",
    description: "The largest conference dedicated to Platform Engineering.",
  },
  {
    name: "KubeCon + CloudNativeCon Europe 2026",
    date: "Mar 23–26, 2026",
    isoDate: "2026-03-23",
    location: "Amsterdam, NL",
    region: "Europe",
    format: "In-person",
    url: "https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/",
    description: "Flagship CNCF event with a strong platform-engineering track.",
  },
  {
    name: "DevOpsDays Berlin",
    date: "Sep 2026",
    isoDate: "2026-09-01",
    location: "Berlin, DE",
    region: "Europe",
    format: "In-person",
    url: "https://devopsdays.org/events/2026-berlin/",
    description: "Community conference on DevOps culture, practices, and tools.",
  },
  {
    name: "SREcon26 EMEA",
    date: "Oct 2026",
    isoDate: "2026-10-01",
    location: "Dublin, IE",
    region: "Europe",
    format: "In-person",
    url: "https://www.usenix.org/srecon",
    description: "USENIX conference for site reliability engineers and platform operators.",
  },
  {
    name: "INTERACT (LeadDev)",
    date: "May 2026",
    isoDate: "2026-05-01",
    location: "London, UK",
    region: "Europe",
    format: "In-person",
    url: "https://leaddev.com/leaddev-live",
    description: "Engineering leadership conference covering DevEx and platform topics.",
  },
  {
    name: "DevOps Enterprise Summit",
    date: "Oct 2026",
    isoDate: "2026-10-15",
    location: "Las Vegas, US",
    region: "North America",
    format: "In-person",
    url: "https://events.itrevolution.com/",
    description: "Long-running summit on DevOps and platform transformation in large enterprises.",
  },
  {
    name: "Config (Backstage / IDP)",
    date: "TBA 2026",
    isoDate: "2026-11-01",
    location: "Online",
    region: "Global / Online",
    format: "Virtual",
    url: "https://backstage.io",
    description: "Backstage and Internal Developer Platform community events.",
  },
  {
    name: "DevEx Summit",
    date: "TBA 2026",
    isoDate: "2026-09-15",
    location: "San Francisco, US",
    region: "North America",
    format: "In-person",
    url: "https://getdx.com",
    description: "Conference focused on Developer Experience research and practice.",
  },
  {
    name: "Platform Engineering Day (CNCF)",
    date: "Co-located with KubeCon",
    isoDate: "2026-03-23",
    location: "Amsterdam, NL",
    region: "Europe",
    format: "In-person",
    url: "https://events.linuxfoundation.org/",
    description: "CNCF day-zero event dedicated to platform engineering.",
  },
];

export const eventRegions = [
  "All",
  "Europe",
  "North America",
  "Asia",
  "Global / Online",
] as const;
