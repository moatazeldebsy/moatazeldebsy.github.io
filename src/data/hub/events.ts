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
    name: "KubeCon + CloudNativeCon Europe 2027",
    date: "Mar 15–18, 2027",
    isoDate: "2027-03-15",
    location: "Barcelona, ES",
    region: "Europe",
    format: "In-person",
    url: "https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/",
    description: "Flagship CNCF event with a strong platform-engineering track.",
  },
  {
    name: "Platform Engineering Day (CNCF)",
    date: "Mar 15, 2027",
    isoDate: "2027-03-15",
    location: "Barcelona, ES",
    region: "Europe",
    format: "In-person",
    url: "https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/co-located-events/platform-engineering-day/",
    description: "CNCF day dedicated to platform engineering, co-located with KubeCon Europe.",
  },
  {
    name: "BackstageCon",
    date: "Mar 15, 2027",
    isoDate: "2027-03-15",
    location: "Barcelona, ES",
    region: "Europe",
    format: "In-person",
    url: "https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/co-located-events/backstagecon/",
    description: "Everything Backstage and developer portals, co-located with KubeCon Europe.",
  },
  {
    name: "SREcon27 Americas",
    date: "Apr 12–14, 2027",
    isoDate: "2027-04-12",
    location: "Seattle, US",
    region: "North America",
    format: "In-person",
    url: "https://www.usenix.org/conference/srecon27americas",
    description: "USENIX conference for site reliability engineers and platform operators.",
  },
  {
    name: "Enterprise AI Summit (IT Revolution)",
    date: "May 5–6, 2027",
    isoDate: "2027-05-05",
    location: "Portland, US",
    region: "North America",
    format: "In-person",
    url: "https://events.itrevolution.com/",
    description: "From the organisers of DevOps Enterprise Summit, now focused on AI in large enterprises.",
  },
  {
    name: "PlatformCon 2027",
    date: "Jun 21–25, 2027",
    isoDate: "2027-06-21",
    location: "Online + London + New York",
    region: "Global / Online",
    format: "Hybrid",
    cfpDeadline: "Feb 7, 2027 (virtual)",
    url: "https://platformcon.com",
    description: "The largest conference dedicated to Platform Engineering.",
  },
  {
    name: "LDX3 London (LeadDev)",
    date: "Jun 28–29, 2027",
    isoDate: "2027-06-28",
    location: "London, UK",
    region: "Europe",
    format: "In-person",
    url: "https://leaddev.com/leaddev-london/",
    description: "Engineering leadership conference covering DevEx and platform topics.",
  },
  {
    name: "KubeCon + CloudNativeCon Japan 2027",
    date: "Aug 25–26, 2027",
    isoDate: "2027-08-25",
    location: "Yokohama, JP",
    region: "Asia",
    format: "In-person",
    url: "https://events.linuxfoundation.org/kubecon-cloudnativecon-japan/",
    description: "CNCF's cloud native conference in Japan.",
  },
  {
    name: "SREcon27 EMEA",
    date: "Oct 5–7, 2027",
    isoDate: "2027-10-05",
    location: "Dublin, IE",
    region: "Europe",
    format: "In-person",
    url: "https://www.usenix.org/conference/srecon27emea",
    description: "USENIX conference for site reliability engineers and platform operators.",
  },
  {
    name: "LeadDev Berlin 2027",
    date: "Nov 4–5, 2027",
    isoDate: "2027-11-04",
    location: "Berlin, DE",
    region: "Europe",
    format: "In-person",
    url: "https://leaddev.com/leaddev-berlin/",
    description: "Engineering leadership conference for leaders across Europe.",
  },
  {
    name: "KubeCon + CloudNativeCon North America 2027",
    date: "Nov 8–11, 2027",
    isoDate: "2027-11-08",
    location: "New Orleans, US",
    region: "North America",
    format: "In-person",
    url: "https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america/",
    description: "The North American edition of the flagship CNCF event.",
  },
];

export const eventRegions = [
  "All",
  "Europe",
  "North America",
  "Asia",
  "Global / Online",
] as const;
