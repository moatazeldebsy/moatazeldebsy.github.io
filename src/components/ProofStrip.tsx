const rows = [
  { label: "Worked at", names: ["Aviv Group", "Bitrise", "Delivery Hero", "Zalando"], className: "text-lg font-semibold" },
  {
    label: "Spoken at",
    names: ["WeAreDevelopers World Congress", "Droidcon Berlin, UK and Italy", "iOS Conf SG", "Craft Conference", "React Day Berlin", "GitNation", "Android Worldwide"],
    className: "text-sm md:text-base font-medium",
  },
];

/** Companies and conferences, directly below the top of the homepage. */
export default function ProofStrip() {
  return (
    <section aria-label="Companies and conferences" className="py-8 section-padding bg-section-alt border-y border-border">
      <dl className="max-w-6xl mx-auto space-y-4">
        {rows.map((row) => (
          <div key={row.label} className="md:flex md:items-baseline">
            <dt className="w-32 shrink-0 text-sm text-muted-foreground mb-1 md:mb-0">{row.label}</dt>
            <dd className={`flex flex-wrap gap-x-8 gap-y-1 text-foreground ${row.className}`}>
              {row.names.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
