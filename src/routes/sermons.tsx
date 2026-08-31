import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PlaceholderNote, SiteLayout } from "@/components/site/Layout";
import { ActionLink } from "@/components/ui/action";
import { sermons } from "@/lib/site";

export const Route = createFileRoute("/sermons")({
  head: () => ({
    meta: [
      { title: "Sermons | Better Life Church ZA" },
      {
        name: "description",
        content:
          "Watch and listen to messages from Better Life Church ZA — video, audio and social streams in one place.",
      },
      { property: "og:title", content: "Sermons | Better Life Church ZA" },
      {
        property: "og:description",
        content: "Watch and listen to messages from Better Life Church ZA.",
      },
      { property: "og:url", content: "/sermons" },
    ],
    links: [{ rel: "canonical", href: "/sermons" }],
  }),
  component: Sermons,
});

function Sermons() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Sermons"
        title="Watch & Listen"
        intro="Catch up on messages, revisit a series or share a message with someone who needs it."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <article className="border border-border">
          <div className="flex aspect-video items-center justify-center border-b border-border bg-sand">
            <p className="max-w-md px-6 text-center text-sm text-muted-foreground">
              Featured sermon player placeholder — ready for a YouTube, Facebook Video or audio
              embed once the church supplies its channel.
            </p>
          </div>
          <div className="p-7">
            <p className="eyebrow">Featured message</p>
            <h2 className="mt-3 text-2xl">Featured sermon title to be supplied</h2>
            <p className="mt-3 text-muted-foreground">
              Speaker, series and date will appear here once sermon content is provided.
            </p>
          </div>
        </article>

        <h2 className="mt-16 text-2xl">Recent messages</h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {[...sermons, ...sermons].map((s, i) => (
            <li key={i} className="flex items-start justify-between gap-4 py-5">
              <div className="min-w-0">
                <h3 className="truncate text-lg">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {s.series} · {s.date}
                </p>
              </div>
              <span className="mt-1 shrink-0 border border-border px-2.5 py-1 text-[0.65rem] tracking-[0.15em] uppercase">
                {s.format}
              </span>
            </li>
          ))}
        </ul>

        <PlaceholderNote>
          All sermon entries are placeholders. YouTube, Facebook and audio integrations can be
          connected as soon as links are supplied.
        </PlaceholderNote>

        <ActionLink to="/contact" variant="accent" className="mt-10">
          Plan Your Visit
        </ActionLink>
      </section>
    </SiteLayout>
  );
}
