import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-peri/15">
      <div className="max-w-container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 md:gap-12 mb-16">
          {/* Brand & Trust Column */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-4 group"
              aria-label="Kepiai home"
            >
              <Image
                src="/capybara-mark.png"
                alt=""
                width={802}
                height={630}
                className="h-7 w-auto"
              />
              <span className="font-sora font-bold text-navy text-lg">
                kepiai
              </span>
            </Link>
            <p className="text-ink/75 text-[14px] leading-relaxed font-medium mb-3">
              Chill. We&apos;ve got the metrics.
            </p>
            <p className="text-ink/65 text-[13px] leading-relaxed max-w-[320px]">
              We access client platform data only through official APIs, with the client&apos;s authorisation. We do not scrape, and we never ask for platform passwords.
            </p>
          </div>

          {/* Solutions Column */}
          <div>
            <p className="font-mono text-indigo text-[11px] tracking-[0.08em] uppercase mb-4 font-semibold">
              Solutions
            </p>
            <ul className="space-y-3 text-[14px] text-ink/75">
              <li>
                <Link
                  href="/performance"
                  className="hover:text-indigo transition-colors"
                >
                  Performance
                </Link>
              </li>
              <li>
                <Link
                  href="/report"
                  className="hover:text-indigo transition-colors"
                >
                  Report
                </Link>
              </li>
              <li>
                <Link
                  href="/analyst-support"
                  className="hover:text-indigo transition-colors"
                >
                  Analyst Support
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-indigo transition-colors"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <p className="font-mono text-indigo text-[11px] tracking-[0.08em] uppercase mb-4 font-semibold">
              Company
            </p>
            <ul className="space-y-3 text-[14px] text-ink/75">
              <li>
                <Link
                  href="/about"
                  className="hover:text-indigo transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/about#story"
                  className="hover:text-indigo transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <a
                  href="https://instagram.com/kepiai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <p className="font-mono text-indigo text-[11px] tracking-[0.08em] uppercase mb-4 font-semibold">
              Legal
            </p>
            <ul className="space-y-3 text-[14px] text-ink/75">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-indigo transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-indigo transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="hover:text-indigo transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <a
                  href="mailto:halo@kepiai.co?subject=Data%20Processing%20Addendum"
                  className="hover:text-indigo transition-colors"
                >
                  Data Processing Addendum
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="hairline mb-8" />

        {/* Base Row: Copyright and Contact Info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-ink/70 text-[12px]">
          <p>© 2026 Kepiai. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="mailto:halo@kepiai.co"
              data-cta-location="footer"
              className="hover:text-indigo transition-colors"
            >
              halo@kepiai.co
            </a>
            <span aria-hidden="true" className="text-peri/40">·</span>
            <span>WhatsApp [to be added]</span>
            <span aria-hidden="true" className="text-peri/40">·</span>
            <span>Jakarta, Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
