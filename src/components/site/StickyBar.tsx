import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

export function StickyBar() {
  return (
    <div className="sticky bottom-0 z-40 grid grid-cols-2 border-t border-border bg-background/95 backdrop-blur-[2px] lg:hidden">
      <Link
        to="/contact"
        hash="whatsapp"
        className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold"
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        WhatsApp
      </Link>
      <Link
        to="/contact"
        className="flex items-center justify-center bg-accent py-3.5 text-sm font-semibold text-accent-foreground"
      >
        Plan Your Visit
      </Link>
    </div>
  );
}
