import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PlaceholderNote, SiteLayout } from "@/components/site/Layout";
import { ActionLink } from "@/components/ui/action";
import { ministries } from "@/lib/site";

export const Route = createFileRoute("/ministries")({
  head: () => ({
    meta: [
      { title: "Ministries | Better Life Church ZA" },
      {
        name: "description",
        content:
          "Ministries at Better Life Church ZA — places to belong, grow and serve across children, youth, adults, worship, community and prayer.",
      },
      { property: "og:title", content: "Ministries | Better Life Church ZA" },
      {
        property: "og:description",
        content: "Places to belong, grow and serve at Better Life Church ZA.",
      },
      { property: "og:url", content: "/ministries" },
    ],
    links: [{ rel: "canonical", href: "/ministries" }],
  }),
  component: Ministries,
});

function Ministries() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Ministries"
        title="Places to belong and to serve"
        intro="Church works best when everyone has somewhere to grow and something to give."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <ul className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((m) => (
            <li key={m.title} className="bg-background p-8">
              <h2 className="text-2xl">{m.title}</h2>
              <p className="mt-3 text-muted-foreground">{m.body}</p>
              {m.placeholder && (
                <p className="mt-6 text-[0.68rem] tracking-[0.18em] text-muted-foreground uppercase">
                  Placeholder content
                </p>
              )}
            </li>
          ))}
        </ul>

        <PlaceholderNote>
          These ministry categories are structural placeholders. Descriptions, leaders and meeting
          times will be replaced with the church&rsquo;s actual ministry information.
        </PlaceholderNote>

        <ActionLink to="/contact" variant="accent" className="mt-10">
          Plan Your Visit
        </ActionLink>
      </section>
    </SiteLayout>
  );
}
