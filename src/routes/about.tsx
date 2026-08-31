import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PlaceholderNote, SiteLayout } from "@/components/site/Layout";
import { ActionLink } from "@/components/ui/action";
import { purposes } from "@/lib/site";
import worship from "@/assets/worship.jpeg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Better Life Church ZA" },
      {
        name: "description",
        content:
          "Learn who Better Life Church ZA is — a welcoming community shaped by leading, teaching, fellowship and caring.",
      },
      { property: "og:title", content: "About Us | Better Life Church ZA" },
      {
        property: "og:description",
        content: "A welcoming community shaped by leading, teaching, fellowship and caring.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About"
        title="More Than a Sunday Service"
        intro="Better Life Church ZA is a community of people learning to follow Jesus together — growing in faith, sharing life and caring for one another."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="space-y-5 text-lg text-muted-foreground">
            <p>
              We believe church is a family, not an event. Our gatherings are warm and unhurried,
              our teaching is grounded in Scripture, and our doors are open to anyone — whatever
              your background or where you find yourself on the journey of faith.
            </p>
            <p>
              Everything we do flows out of four commitments: leading, teaching, fellowship and
              caring. They shape how we gather, how we serve and how we treat the community around
              us.
            </p>
            <p>
              Our hope is simple: that people encounter God, find real relationships and experience
              the better life Jesus speaks about.
            </p>
            <PlaceholderNote>
              Church history, leadership, denomination and location details are intentionally left
              out of this demo. They will be added once supplied by the church.
            </PlaceholderNote>
          </div>
          <img
            src={worship}
            alt="A Better Life Church ZA gathering in progress"
            width={1200}
            height={900}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-sm object-cover"
          />
        </div>

        <div className="mt-20 grid gap-x-14 gap-y-10 border-t border-border pt-12 sm:grid-cols-2">
          {purposes.map((p) => (
            <article key={p.title}>
              <h2 className="rule-accent text-2xl">{p.title}</h2>
              <p className="mt-3 text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-3">
          <ActionLink to="/contact" variant="accent">
            Plan Your Visit
          </ActionLink>
          <ActionLink to="/ministries" variant="outline">
            Explore Our Ministries
          </ActionLink>
        </div>
      </section>
    </SiteLayout>
  );
}
