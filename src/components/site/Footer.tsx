import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { church, nav } from "@/lib/site";

const socials = [
  { key: "facebook", label: "Facebook", Icon: Facebook, url: church.social.facebook.url },
  { key: "instagram", label: "Instagram", Icon: Instagram, url: church.social.instagram.url },
  { key: "youtube", label: "YouTube", Icon: Youtube, url: church.social.youtube.url },
];

export function Footer() {
  return (
    <footer className="bg-ink text-background">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <img
              src={logo}
              alt="Better Life Church ZA logo"
              width={64}
              height={64}
              loading="lazy"
              className="h-16 w-16 rounded-full object-cover"
            />
            <p className="mt-5 font-display text-xl">{church.name}</p>
            <p className="mt-2 text-sm text-background/70">{church.purposeLine}</p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-background/50">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-background/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-background/50">Connect</p>
            <div className="mt-4 flex gap-3">
              {socials.map(({ key, label, Icon, url }) =>
                url ? (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${church.name} on ${label}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-background/25 transition-colors hover:bg-accent hover:text-ink"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ) : (
                  <span
                    key={key}
                    title={`${label} link to be supplied`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-dashed border-background/25 text-background/40"
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                    <span className="sr-only">{label} link to be supplied</span>
                  </span>
                ),
              )}
            </div>
            {(church.social.instagram.placeholder || church.social.youtube.placeholder) && (
              <p className="mt-4 text-xs text-background/50">
                Some social links are placeholders until the church supplies official page URLs.
              </p>
            )}
          </div>
        </div>

        <p className="mt-12 border-t border-background/15 pt-6 text-xs text-background/55">
          © 2026 {church.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
