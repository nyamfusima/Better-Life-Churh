import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PlaceholderNote, SiteLayout } from "@/components/site/Layout";
import { ActionLink } from "@/components/ui/action";

export const Route = createFileRoute("/give")({
  head: () => ({
    meta: [
      { title: "Give | Better Life Church ZA" },
      {
        name: "description",
        content:
          "Support the work of Better Life Church ZA. Giving details will be published once confirmed by the church.",
      },
      { property: "og:title", content: "Give | Better Life Church ZA" },
      {
        property: "og:description",
        content: "Support the ministry and community work of Better Life Church ZA.",
      },
      { property: "og:url", content: "/give" },
    ],
    links: [{ rel: "canonical", href: "/give" }],
  }),
  component: Give,
});

const methods = [
  { title: "EFT / Bank transfer", body: "Banking details to be supplied by the church." },
  { title: "In person", body: "Giving during gatherings — details to be supplied." },
  { title: "Online giving", body: "Payment gateway can be integrated on request." },
];

function Give() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Give"
        title="Generosity that serves people"
        intro="Every gift supports teaching, ministry and practical care in our community."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <ul className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {methods.map((m) => (
            <li key={m.title} className="bg-background p-8">
              <h2 className="text-xl">{m.title}</h2>
              <p className="mt-3 text-muted-foreground">{m.body}</p>
              <p className="mt-6 text-[0.68rem] tracking-[0.18em] text-muted-foreground uppercase">
                Placeholder content
              </p>
            </li>
          ))}
        </ul>

        <PlaceholderNote>
          No banking or payment details have been supplied. This page is structured so real giving
          information or an online payment integration can be added later.
        </PlaceholderNote>

        <ActionLink to="/contact" variant="accent" className="mt-10">
          Contact Us
        </ActionLink>
      </section>
    </SiteLayout>
  );
}
