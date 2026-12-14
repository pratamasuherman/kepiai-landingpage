"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics";

export function AnalyticsListener() {
  const pathname = usePathname();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const d = a.dataset;
      if (href.startsWith("mailto:")) {
        if (href.includes("Data%20Processing%20Addendum")) return track("dpa_request");
        return track("generate_lead", {
          cta_location: d.ctaLocation ?? "unknown",
          plan_id: d.plan,
          billing_period: d.billing,
          addon_tier: d.addonTier,
          display_currency: d.currency,
          value: d.value ? Number(d.value) : undefined,
          currency: d.value ? "IDR" : undefined,
        });
      }
      const menu = a.closest("#mobile-menu") ? "mobile"
        : a.closest("header") ? "desktop"
        : a.closest("footer") ? "footer" : null;
      if (menu) track("nav_click", {
        menu,
        link_text: (a.getAttribute("aria-label") || a.textContent || "").trim(),
        link_url: href,
      });
    };
    document.addEventListener("click", onClick);
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        track((en.target as HTMLElement).dataset.trackView as string);
        io.unobserve(en.target);
      }
    }, { threshold: 0.3 });
    document.querySelectorAll("[data-track-view]").forEach((el) => io.observe(el));
    return () => { document.removeEventListener("click", onClick); io.disconnect(); };
  }, [pathname]);
  return null;
}
