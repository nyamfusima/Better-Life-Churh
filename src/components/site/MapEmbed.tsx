/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    google: typeof google;
    initBetterLifeMap?: (() => void) | undefined;
    gm_authFailure?: (() => void) | undefined;
  }
}

function getMapsSearchUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function getOsmEmbedUrl(lat: number, lng: number) {
  const delta = 0.02;
  const bbox = `${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
}

interface MapEmbedProps {
  address: string;
  lat: number;
  lng: number;
}

export function MapEmbed({ address, lat, lng }: MapEmbedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  useEffect(() => {
    if (!ref.current) return;

    const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
    const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"];

    if (!key) {
      setStatus("error");
      return;
    }

    const fallbackTimer = window.setTimeout(() => {
      setStatus("error");
    }, 4000);

    const init = () => {
      if (!ref.current || !window.google?.maps) return;

      const map = new window.google.maps.Map(ref.current, {
        center: { lat, lng },
        zoom: 15,
      });

      new window.google.maps.Marker({
        map,
        position: { lat, lng },
        title: address,
      });

      window.google.maps.event.addListenerOnce(map, "tilesloaded", () => {
        setStatus("ready");
        window.clearTimeout(fallbackTimer);
      });
    };

    window.gm_authFailure = () => {
      window.clearTimeout(fallbackTimer);
      setStatus("error");
    };

    if (window.google?.maps) {
      init();
      return;
    }

    const existing = document.querySelector('script[src*="maps.googleapis.com/maps/api/js"]');
    if (existing) {
      const previous = window.initBetterLifeMap;
      window.initBetterLifeMap = () => {
        previous?.();
        init();
      };
      return;
    }

    window.initBetterLifeMap = init;

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=initBetterLifeMap&channel=${channel}`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.initBetterLifeMap = undefined;
      window.gm_authFailure = undefined;
    };
  }, [address, lat, lng]);

  if (status === "error") {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-sand">
        <iframe
          title="Map location fallback"
          src={getOsmEmbedUrl(lat, lng)}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-background/90 px-4 py-2 text-center text-xs text-muted-foreground">
          <a
            href={getMapsSearchUrl(address)}
            target="_blank"
            rel="noreferrer noopener"
            className="underline hover:text-foreground"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-sand">
      <div ref={ref} className="h-full w-full" />
      {status !== "ready" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="max-w-xs px-6 text-center text-sm text-muted-foreground">
            Loading map…
          </p>
        </div>
      )}
    </div>
  );
}
