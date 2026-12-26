import craft from "@/assets/events/craft.svg";
import droidcon from "@/assets/events/droidcon.svg";
import iosConfSg from "@/assets/events/ios-conf-sg.svg";
import reactDayBerlin from "@/assets/events/react-day-berlin.svg";
import weAreDevelopers from "@/assets/events/wearedevelopers.svg";

// `text` is written next to the logo when the logo alone doesn't say it.
const conferences = [
  { name: "WeAreDevelopers", logo: weAreDevelopers, className: "h-5", text: "WeAreDevelopers World Congress" },
  { name: "droidcon", logo: droidcon, className: "h-5", text: "Berlin, UK and Italy" },
  // Several colours, so it becomes grey. In one colour the drawing would disappear.
  { name: "iOS Conf SG", logo: iosConfSg, className: "h-8 !brightness-75 grayscale dark:!invert-0 dark:!brightness-100", text: "iOS Conf SG" },
  { name: "Craft Conference", logo: craft, className: "h-7" },
  { name: "React Day Berlin", logo: reactDayBerlin, className: "h-7", text: "React Day Berlin" },
  { name: "Android Worldwide", text: "Android Worldwide" },
];

/** Conferences spoken at. Used on the homepage and the speaking page. */
export default function ConferenceLogos() {
  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-4 text-base font-semibold text-foreground">
      {conferences.map((event) => (
        <span key={event.name} className="inline-flex items-center gap-2.5">
          {event.logo && (
            <img
              src={event.logo}
              alt={event.text?.includes(event.name) ? "" : event.name}
              className={`w-auto brightness-0 dark:invert ${event.className}`}
            />
          )}
          {event.text}
        </span>
      ))}
    </div>
  );
}
