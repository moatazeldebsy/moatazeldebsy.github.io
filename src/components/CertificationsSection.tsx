import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ExternalLink, Award } from "lucide-react";
import finopsLogo from "@/assets/finops-logo.png";

const certifications = [
  {
    title: "Datadog Certified: Datadog Fundamentals",
    issuer: "Datadog",
    badge: "https://images.credly.com/size/340x340/images/77d92dec-5c60-447b-8326-c592812f2483/blob",
    url: "https://www.credly.com/badges/7115900f-92fb-4d98-a6dd-dcc1f7d0dc8e",
    expires: "Apr 2029",
  },
  {
    title: "Certified GitOps Associate (CGOA)",
    issuer: "The Linux Foundation",
    badge: "https://images.credly.com/size/340x340/images/7219d055-4e97-439c-b244-8fbe885fa06b/image.png",
    url: "https://www.credly.com/badges/1ccb1498-451d-4964-86e0-41928fcc0df5/public_url",
    expires: "Jul 2027",
  },
  {
    title: "Kubernetes and Cloud Native Associate (KCNA)",
    issuer: "The Linux Foundation",
    badge: "https://images.credly.com/size/340x340/images/f28f1d88-428a-47f6-95b5-7da1dd6c1000/KCNA_badge.png",
    url: "https://www.credly.com/badges/137ed25f-9eb7-4804-8cf3-e55a67ad21f6/public_url",
    expires: "Jul 2027",
  },
  {
    title: "Certified Cloud Native Platform Engineering Associate (CNPA)",
    issuer: "The Linux Foundation",
    badge: "https://images.credly.com/size/340x340/images/bf3fc97e-a12c-4567-86ea-01639b9b15fb/blob",
    url: "https://www.credly.com/badges/9776fecc-4ed3-490e-8e79-6609c0e61ed5",
    expires: "Jun 2027",
  },
  {
    title: "Certified Backstage Associate (CBA)",
    issuer: "The Linux Foundation",
    badge: "https://images.credly.com/size/340x340/images/d84e4fb0-dc7f-4d79-b1eb-a8a973da4965/image.png",
    url: "https://www.credly.com/badges/e029efb8-df4b-491d-a5de-bc0bf8190abc",
    expires: "May 2027",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    badge: "https://images.credly.com/size/340x340/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png",
    url: "https://www.credly.com/badges/f70be083-1071-4ac9-b1f8-430faadbff4d",
  },
  {
    title: "GitHub Copilot Certified",
    issuer: "GitHub",
    badge: "https://images.credly.com/size/340x340/images/89efc3e7-842b-4790-b09b-9ea5efc71ec3/image.png",
    url: "https://www.credly.com/badges/20dce440-2514-4a65-8a49-179c79b117b0/public_url",
  },
  {
    title: "Introduction to FinOps",
    issuer: "FinOps Foundation",
    badge: finopsLogo,
    url: "https://verify.skilljar.com/c/3knsj5s24xah",
  },
];

export default function CertificationsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="certifications" className="py-12 md:py-16 section-padding bg-background">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Credentials
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          Certifications
        </h2>
        <p
          className={`text-muted-foreground max-w-2xl mb-8 leading-relaxed ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.15s" }}
        >
          Professional certifications in cloud-native technologies, platform engineering, and DevOps.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col items-center text-center rounded-xl border border-border bg-card p-5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.2 + i * 0.06}s` }}
            >
              <div className="w-20 h-20 mb-4 rounded-lg overflow-hidden bg-muted/50 flex items-center justify-center">
                <img
                  src={cert.badge}
                  alt={cert.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <h3 className="text-sm font-semibold text-foreground leading-snug mb-1 group-hover:text-accent transition-colors line-clamp-2">
                {cert.title}
              </h3>
              <p className="text-xs text-muted-foreground mb-1">{cert.issuer}</p>
              {cert.expires && (
                <p className="text-[10px] text-muted-foreground/70">Expires {cert.expires}</p>
              )}
              <ExternalLink
                size={12}
                className="absolute top-3 right-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </a>
          ))}
        </div>

        <div
          className={`mt-10 text-center ${isVisible ? "animate-fade-up" : "opacity-0"}`}
          style={{ animationDelay: "0.7s" }}
        >
          <a
            href="https://www.credly.com/users/moataz-nabil.7350ea3e/badges"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors underline underline-offset-4 decoration-border hover:decoration-accent"
          >
            <Award size={16} />
            View all badges on Credly
          </a>
        </div>
      </div>
    </section>
  );
}
