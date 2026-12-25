import avivGroup from "@/assets/companies/aviv-group.svg";
import bitrise from "@/assets/companies/bitrise.svg";
import deliveryHero from "@/assets/companies/delivery-hero.svg";
import zalando from "@/assets/companies/zalando.svg";

// Bitrise and Zalando are symbols, so their name is written next to them.
const companies = [
  { name: "Aviv Group", logo: avivGroup, className: "h-5" },
  { name: "Bitrise", logo: bitrise, className: "h-6", showName: true },
  { name: "Delivery Hero", logo: deliveryHero, className: "h-6" },
  { name: "Zalando", logo: zalando, className: "h-5", showName: true },
];

const conferences = ["WeAreDevelopers World Congress", "Droidcon Berlin, UK and Italy", "iOS Conf SG", "Craft Conference", "React Day Berlin", "GitNation", "Android Worldwide"];

const label = "w-32 shrink-0 text-sm text-muted-foreground mb-2 md:mb-0";

/** Companies and conferences, directly below the top of the homepage. */
export default function ProofStrip() {
  return (
    <section aria-label="Companies and conferences" className="py-8 section-padding bg-section-alt border-y border-border">
      <dl className="max-w-6xl mx-auto space-y-6">
        <div className="md:flex md:items-center">
          <dt className={label}>Worked at</dt>
          <dd className="flex flex-wrap items-center gap-x-10 gap-y-4 text-lg font-semibold text-foreground">
            {companies.map((company) => (
              <span key={company.name} className="inline-flex items-center gap-2">
                <img
                  src={company.logo}
                  alt={company.showName ? "" : company.name}
                  className={`${company.className} w-auto brightness-0 dark:invert`}
                />
                {company.showName && company.name}
              </span>
            ))}
          </dd>
        </div>
        <div className="md:flex md:items-baseline">
          <dt className={label}>Spoken at</dt>
          <dd className="flex flex-wrap gap-x-8 gap-y-1 text-sm md:text-base font-medium text-foreground">
            {conferences.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
