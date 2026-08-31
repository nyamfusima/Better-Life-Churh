import { createFileRoute } from "@tanstack/react-router";
import { Clock, Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { MapEmbed } from "@/components/site/MapEmbed";
import { PageHero, SiteLayout } from "@/components/site/Layout";
import { ActionAnchor } from "@/components/ui/action";
import { geocodeAddress } from "@/lib/maps.functions";
import { church } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Plan Your Visit & Contact | Better Life Church ZA" },
      {
        name: "description",
        content:
          "Plan your visit to Better Life Church ZA or get in touch. We'd love to welcome you and help you find your way.",
      },
      { property: "og:title", content: "Plan Your Visit & Contact | Better Life Church ZA" },
      {
        property: "og:description",
        content: "Plan your visit to Better Life Church ZA or get in touch with our team.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  loader: async ({ context }) => {
    const coords = await context.queryClient.ensureQueryData({
      queryKey: ["geocode", church.contact.address],
      queryFn: () => geocodeAddress({ data: { address: church.contact.address } }),
    });
    return { coords };
  },
  component: Contact,
});

function Contact() {
  const { coords } = Route.useLoaderData();
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Visit"
        title="We'd Love to Welcome You"
        intro="Tell us you're coming and we'll look out for you, save you a seat and help you find your way around."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-2xl">Plan your visit</h2>
            <form
              className="mt-6 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <Field label="Your name" id="name" />
              <Field label="Email or phone" id="reach" />
              <Field label="Which gathering are you hoping to join?" id="when" />
              <div>
                <label htmlFor="message" className="block text-sm font-medium">
                  Anything we should know?
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="mt-2 w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/85"
              >
                Plan Your Visit
              </button>
              <p className="text-xs text-muted-foreground">
                Demo form — submissions are not yet delivered anywhere. Email or WhatsApp routing can
                be connected on request.
              </p>
            </form>
          </div>

          <div>
            <h2 className="text-2xl">Contact details</h2>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              <Detail
                icon={<MapPin className="h-4 w-4" />}
                label="Location"
                value={church.contact.address}
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.contact.address)}`}
              />
              <Detail
                icon={<Clock className="h-4 w-4" />}
                label="Service times"
                value={church.services.map((s) => `${s.name}: ${s.time}`).join(" · ")}
              />
              <Detail
                icon={<Phone className="h-4 w-4" />}
                label="Phone"
                value={church.contact.phone}
                href={`tel:${church.contact.phone.replace(/\s/g, "")}`}
              />
              <Detail
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                value={church.contact.email}
                href={`mailto:${church.contact.email}`}
              />
              <div id="whatsapp" className="scroll-mt-24">
                <Detail
                  icon={<MessageCircle className="h-4 w-4" />}
                  label="WhatsApp"
                  value={church.contact.whatsapp}
                  href={`https://wa.me/${church.contact.whatsapp.replace(/\s/g, "").replace(/^0/, "27")}`}
                />
              </div>
            </dl>

            <div className="mt-8">
              <MapEmbed
                address={church.contact.address}
                lat={coords.lat}
                lng={coords.lng}
              />
            </div>

            <div className="mt-8">
              {church.social.facebook.url ? (
                <ActionAnchor
                  href={church.social.facebook.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Facebook className="h-4 w-4" aria-hidden /> Follow Us on Facebook
                </ActionAnchor>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-sm border border-dashed border-ink/30 px-6 py-3 text-sm font-semibold text-muted-foreground">
                  <Facebook className="h-4 w-4" aria-hidden /> Facebook link to be supplied
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, id }: { label: string; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type="text"
        className="mt-2 w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-sm"
      />
    </div>
  );
}

function Detail({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4 py-5">
      <span className="mt-1 shrink-0 text-muted-foreground" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="eyebrow">{label}</dt>
        <dd className="mt-1.5">
          {href ? (
            <a href={href} className="hover:text-accent hover:underline">
              {value}
            </a>
          ) : (
            value
          )}
        </dd>
      </div>
    </div>
  );
}
