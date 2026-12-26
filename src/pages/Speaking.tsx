import { useState } from "react";
import { Check, Copy, Download, ExternalLink, Mail, Youtube } from "lucide-react";
import masterclass from "@/assets/wad-masterclass.jpeg";
import ConferenceLogos from "@/components/ConferenceLogos";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PhotoBanner from "@/components/PhotoBanner";
import FeaturedTalks from "@/components/speaking/FeaturedTalks";
import Publications from "@/components/speaking/Publications";
import TalkCard from "@/components/speaking/TalkCard";
import { playlistUrl, talks } from "@/data/talks";

const invite = `mailto:moatazeldebsy@gmail.com?subject=${encodeURIComponent("Speaking invitation")}&body=${encodeURIComponent(
  "Hi Moataz,\n\nEvent and date:\n\nLocation, or online:\n\nAudience:\n\nTopic you have in mind:\n",
)}`;

// Every topic comes from a talk or workshop already given.
const topics = [
  { title: "AI in testing", text: "Where tools like GitHub Copilot speed up testing, and where people still need to decide.", format: "Workshop" },
  { title: "Contract testing with MCP", text: "How APIs can describe and test themselves, and run those checks in CI.", format: "Talk" },
  { title: "Cloud-native testing", text: "Hands-on testing for modern infrastructure, for QA, DevOps and backend engineers.", format: "Masterclass" },
  { title: "Mobile DevOps", text: "Getting Android, iOS and React Native apps from development to production.", format: "Talk" },
  { title: "Mobile UI tests at scale", text: "Running large UI test suites in parallel on Android and iOS.", format: "Talk" },
  { title: "Security in mobile CI/CD", text: "Adding security testing to Android and iOS pipelines.", format: "Talk" },
];

const bio =
  "Moataz Eldebsy (also known as Moataz Nabil) is an Engineering Manager in Berlin with 15+ years in software, and leads two platform teams at Aviv Group. Author of the Mobile DevOps Playbook and instructor of four Test Automation University courses, Moataz speaks about testing, CI/CD, mobile DevOps and AI in engineering. Past stages include WeAreDevelopers World Congress, droidcon, iOS Conf SG and Craft Conference.";

const photos = [
  { label: "Portrait", file: "/photos/moataz-eldebsy-portrait.png" },
  { label: "On stage", file: "/photos/moataz-eldebsy-on-stage.jpg" },
];

const heading = "text-2xl md:text-3xl font-bold text-foreground mb-8";
const inviteButton =
  "inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity";

function CopyBio() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => navigator.clipboard.writeText(bio).then(() => setCopied(true))}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-accent/50 text-accent text-sm font-medium hover:bg-accent/10 transition-colors"
    >
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : "Copy bio"}</span>
    </button>
  );
}

export default function Speaking() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <PhotoBanner>
        <h1 className="text-4xl lg:text-[2.75rem] xl:text-5xl font-bold mb-6 leading-[1.1]">
          Talks and workshops on testing, CI/CD and AI
        </h1>
        <p className="text-lg text-hero-muted max-w-xl leading-relaxed mb-8">
          I share what works in real engineering teams, with examples people can use the next day.
        </p>
        <a href={invite} className={inviteButton}>
          <Mail size={16} aria-hidden="true" /> Invite me to speak
        </a>
      </PhotoBanner>

      <section aria-label="Conferences" className="py-8 section-padding bg-section-alt border-y border-border">
        <div className="max-w-6xl mx-auto">
          <ConferenceLogos />
        </div>
      </section>

      <section id="topics" className="py-12 md:py-16 section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className={heading}>What I speak about</h2>
          <div className="grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-start">
            <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              {topics.map((topic) => (
                <div key={topic.title}>
                  <dt className="text-lg font-semibold mb-1">{topic.title}</dt>
                  <dd className="text-muted-foreground leading-relaxed">
                    {topic.text} <span className="font-medium text-accent">{topic.format}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <img
              src={masterclass}
              alt="Cloud-Native Testing: A Hands-On Masterclass for Modern Infrastructure, WeAreDevelopers World Congress, Berlin, 8 July 2026"
              width={800}
              height={533}
              loading="lazy"
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section id="talks" className="py-12 md:py-16 section-padding bg-section-alt">
        <div className="max-w-6xl mx-auto">
          <h2 className={heading}>Latest</h2>
          <FeaturedTalks />
          <h2 className={`${heading} mt-12`}>More talks to watch</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {talks.map((talk) => (
              <li key={talk.url}>
                <TalkCard talk={talk} />
              </li>
            ))}
          </ul>
          <a
            href={playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors"
          >
            <Youtube size={16} className="text-red-500" aria-hidden="true" />
            Watch the playlist on YouTube
            <ExternalLink size={12} className="text-accent" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="organisers" className="py-12 md:py-16 section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className={heading}>For organisers</h2>
          <div className="grid md:grid-cols-[3fr_2fr] gap-10 lg:gap-16">
            <div>
              <h3 className="text-lg font-semibold mb-3">Short bio</h3>
              <p className="leading-relaxed mb-6">{bio}</p>
              <CopyBio />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Photos</h3>
              <ul className="grid grid-cols-2 gap-4">
                {photos.map((photo) => (
                  <li key={photo.file}>
                    <a href={photo.file} download className="group block">
                      <img src={photo.file} alt="" loading="lazy" className="aspect-square w-full rounded-xl object-cover object-top mb-2" />
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:underline underline-offset-4">
                        <Download size={15} aria-hidden="true" /> {photo.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 section-padding bg-section-alt">
        <div className="max-w-6xl mx-auto">
          <h2 className={heading}>Book and courses</h2>
          <Publications />
          <p className="mt-12 pt-8 border-t border-border flex flex-wrap items-center gap-x-6 gap-y-4 text-lg font-semibold">
            Planning an event?
            <a href={invite} className={inviteButton}>
              <Mail size={16} aria-hidden="true" /> Invite me to speak
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
