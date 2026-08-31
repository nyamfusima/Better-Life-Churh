import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Facebook, Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { ActionAnchor, ActionLink } from "@/components/ui/action";
import { church, events, ministries, purposes, sermons } from "@/lib/site";
import worship from "@/assets/worship.jpeg";
import congregation from "@/assets/congregation.jpeg";
import gathering from "@/assets/gathering.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Better Life Church ZA | Leading • Teaching • Fellowship • Caring" },
      {
        name: "description",
        content:
          "Better Life Church ZA is a welcoming church community centred on leading, teaching, fellowship and caring. Discover our church, connect with our community and plan your visit.",
      },
      { property: "og:title", content: "Better Life Church ZA | Leading • Teaching • Fellowship • Caring" },
      {
        property: "og:description",
        content:
          "A welcoming church community centred on leading, teaching, fellowship and caring. Plan your visit.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate bg-ink text-background">
        <img
          src={congregation}
          alt="The Better Life Church ZA community standing together outside the church building"
          width={1600}
          height={1200}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-ink/70" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 py-28 text-center sm:py-36 lg:py-44">
          <p className="eyebrow text-accent">{church.tagline} · {church.verse}</p>
          <h1 className="mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-7xl">
            Leading. Teaching.
            <br />
            Fellowship. Caring.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-background/85">
            A place to grow in faith, build meaningful relationships and discover a better life
            together.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ActionLink to="/contact" variant="accent">
              Plan Your Visit
            </ActionLink>
            <ActionLink to="/about" variant="onDark">
              Learn More
            </ActionLink>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <img
            src={worship}
            alt="Members of Better Life Church ZA seated together during a service"
            width={1200}
            height={900}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-sm object-cover"
          />
          <div>
            <p className="eyebrow">Welcome</p>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">
              Welcome to Better Life Church ZA
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              We are a community of people learning to follow Jesus together. Our life as a church
              is shaped by four simple commitments: leading people toward God, teaching Scripture
              faithfully, sharing honest fellowship and caring for one another.
            </p>
            <p className="mt-4 text-muted-foreground">
              Whether you have been part of church your whole life or are exploring faith for the
              first time, you are welcome here — exactly as you are.
            </p>
            <ActionLink to="/about" variant="outline" className="mt-8">
              Discover Our Story <ArrowRight className="h-4 w-4" aria-hidden />
            </ActionLink>
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section className="border-y border-border bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="eyebrow">Our purpose</p>
          <h2 className="mt-4 max-w-2xl text-3xl leading-tight sm:text-4xl">
            Four commitments that shape everything we do
          </h2>
          <div className="mt-14 grid gap-x-14 gap-y-12 sm:grid-cols-2">
            {purposes.map((p, i) => (
              <article
                key={p.title}
                className="border-t border-ink/15 pt-6 md:grid md:grid-cols-[3rem_1fr] md:gap-6"
              >
                <span className="font-display text-sm text-muted-foreground">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-2xl">{p.title}</h3>
                  <p className="mt-3 text-muted-foreground">{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About / Our story */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">More Than a Sunday Service</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Church, for us, is not an hour on a Sunday. It is a family that shows up during the
              week — in homes, over meals, in prayer and in the ordinary moments where faith is
              actually lived.
            </p>
            <p className="mt-4 text-muted-foreground">
              We want people to grow spiritually, to belong to real relationships and to receive
              practical care when life is hard. That is the better life we believe the gospel makes
              possible.
            </p>
            <ActionLink to="/about" variant="solid" className="mt-8">
              Learn More About Us
            </ActionLink>
          </div>
          <img
            src={gathering}
            alt="The congregation of Better Life Church ZA gathered in prayer"
            width={1200}
            height={900}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-sm object-cover"
          />
        </div>
      </section>

      {/* Ministries */}
      <section className="border-y border-border bg-ink text-background">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-accent">Ministries</p>
              <h2 className="mt-4 max-w-xl text-3xl leading-tight sm:text-4xl">
                Places to belong and to serve
              </h2>
            </div>
            <ActionLink to="/ministries" variant="onDark">
              Explore Our Ministries
            </ActionLink>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden border border-background/15 bg-background/15 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((m) => (
              <li key={m.title} className="bg-ink p-8">
                <h3 className="text-2xl">{m.title}</h3>
                <p className="mt-3 text-sm text-background/70">{m.body}</p>
                {m.placeholder && (
                  <p className="mt-5 text-[0.68rem] tracking-[0.18em] text-accent uppercase">
                    Placeholder content
                  </p>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-sm text-background/55">
            Ministry details are placeholders pending confirmation from the church.
          </p>
        </div>
      </section>

      {/* Sermons */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <p className="eyebrow">Sermons</p>
        <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">Watch &amp; Listen</h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <article className="border border-border">
            <div className="flex aspect-video items-center justify-center border-b border-border bg-sand">
              <p className="px-6 text-center text-sm text-muted-foreground">
                Featured sermon player — YouTube, Facebook or audio embed to be connected once the
                church supplies its channel.
              </p>
            </div>
            <div className="p-7">
              <p className="eyebrow">Featured message</p>
              <h3 className="mt-3 text-2xl">Featured sermon title to be supplied</h3>
              <p className="mt-3 text-muted-foreground">
                Speaker, series and date will appear here once sermon content is provided.
              </p>
            </div>
          </article>

          <ul className="divide-y divide-border border-t border-border">
            {sermons.map((s, i) => (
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
        </div>
        <ActionLink to="/sermons" variant="outline" className="mt-10">
          View All Sermons
        </ActionLink>
      </section>

      {/* Events */}
      <section className="border-y border-border bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="eyebrow">Events</p>
          <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">What&rsquo;s Happening</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {events.map((e, i) => (
              <li key={i} className="border border-ink/15 bg-background p-7">
                <p className="eyebrow">Upcoming</p>
                <h3 className="mt-4 text-xl">{e.title}</h3>
                <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden /> {e.when}
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden /> {e.where}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">
            Event names and dates are placeholders until the church calendar is supplied.
          </p>
          <ActionLink to="/events" variant="outline" className="mt-8">
            View All Events
          </ActionLink>
        </div>
      </section>

      {/* Social */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-8 border border-border p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Online</p>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">Stay Connected</h2>
            <p className="mt-5 max-w-xl text-muted-foreground">
              Follow Better Life Church ZA on Facebook for updates, messages, events and what&rsquo;s
              happening in our church community.
            </p>
          </div>
          <div className="lg:justify-self-end">
            {church.social.facebook.url ? (
              <ActionAnchor
                href={church.social.facebook.url}
                target="_blank"
                rel="noreferrer noopener"
                variant="solid"
              >
                <Facebook className="h-4 w-4" aria-hidden /> Follow Us on Facebook
              </ActionAnchor>
            ) : (
              <div>
                <span className="inline-flex items-center gap-2 rounded-sm border border-dashed border-ink/30 px-6 py-3 text-sm font-semibold text-muted-foreground">
                  <Facebook className="h-4 w-4" aria-hidden /> Follow Us on Facebook
                </span>
                <p className="mt-3 max-w-xs text-xs text-muted-foreground">
                  Placeholder — link activates once the official Facebook page URL is supplied.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Visit / Contact */}
      <section className="border-y border-border bg-ink text-background">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="eyebrow text-accent">Visit us</p>
              <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">
                We&rsquo;d Love to Welcome You
              </h2>
              <p className="mt-5 max-w-md text-background/75">
                Let us know you&rsquo;re coming and we&rsquo;ll look out for you, save you a seat and
                help you find your way around.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ActionLink to="/contact" variant="accent">
                  Plan Your Visit
                </ActionLink>
                <ActionLink to="/contact" variant="onDark">
                  Contact Us
                </ActionLink>
              </div>
            </div>
            <dl className="divide-y divide-background/15 border-y border-background/15">
              <Detail icon={<MapPin className="h-4 w-4" />} label="Location" value={church.contact.address} />
              <Detail
                icon={<Clock className="h-4 w-4" />}
                label="Service times"
                value={church.services.map((s) => `${s.name}: ${s.time}`).join(" · ")}
              />
              <Detail icon={<Phone className="h-4 w-4" />} label="Phone" value={church.contact.phone} />
              <Detail icon={<Mail className="h-4 w-4" />} label="Email" value={church.contact.email} />
              <Detail
                icon={<MessageCircle className="h-4 w-4" />}
                label="WhatsApp"
                value={church.contact.whatsapp}
              />
            </dl>
          </div>
          <p className="mt-8 text-sm text-background/55">
            A Google Maps embed will be added here once the church address is confirmed.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate bg-ink text-background">
        <img
          src={congregation}
          alt="The Better Life Church ZA community standing together outside the church building"
          width={1600}
          height={1200}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto max-w-3xl px-5 py-24 text-center lg:py-32">
          <h2 className="text-3xl leading-tight sm:text-5xl">
            There&rsquo;s a place for you at Better Life Church ZA.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-background/85">
            Come as you are. Connect with community. Grow in faith.
          </p>
          <div className="mt-9 flex justify-center">
            <ActionLink to="/contact" variant="accent">
              Plan Your Visit
            </ActionLink>
          </div>
          <p className="mt-8 text-sm text-background/70">
            Questions first?{" "}
            <Link to="/contact" className="underline underline-offset-4 hover:text-accent">
              Talk to us
            </Link>
            .
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4 py-5">
      <span className="mt-1 shrink-0 text-accent" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="eyebrow text-background/50">{label}</dt>
        <dd className="mt-1.5 text-background/85">{value}</dd>
      </div>
    </div>
  );
}
