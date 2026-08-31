import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import { PageHero, PlaceholderNote, SiteLayout } from "@/components/site/Layout";
import { ActionLink } from "@/components/ui/action";
import { events } from "@/lib/site";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events | Better Life Church ZA" },
      {
        name: "description",
        content:
          "What's happening at Better Life Church ZA — gatherings, community events and everything on the church calendar.",
      },
      { property: "og:title", content: "Events | Better Life Church ZA" },
      {
        property: "og:description",
        content: "Gatherings, community events and everything on the Better Life Church ZA calendar.",
      },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: Events,
});

function Events() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Events"
        title="What's Happening"
        intro="Gatherings, community moments and everything else on the church calendar."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <ul className="grid gap-6 md:grid-cols-2">
          {[...events, ...events].map((e, i) => (
            <li key={i} className="border border-border p-7">
              <p className="eyebrow">Upcoming</p>
              <h2 className="mt-4 text-xl">{e.title}</h2>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 shrink-0" aria-hidden /> {e.when}
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden /> {e.where}
              </p>
            </li>
          ))}
        </ul>

        <PlaceholderNote>
          Event names, dates and venues are placeholders until the church calendar is supplied.
        </PlaceholderNote>

        <ActionLink to="/contact" variant="accent" className="mt-10">
          Plan Your Visit
        </ActionLink>
      </section>
    </SiteLayout>
  );
}
