import React from "react";
import { Reveal } from "@/components/reveal";

export interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  notice: string;
  intro?: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  notice,
  intro,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="bg-paper min-h-screen pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-indigo text-[11px] mb-4 tracking-[0.08em] uppercase font-semibold">
            Legal
          </p>
          <h1 className="font-sora font-extrabold text-navy text-[32px] sm:text-[38px] md:text-[44px] leading-[1.15] mb-3">
            {title}
          </h1>
          <p className="font-mono text-ink/60 text-[12px] tracking-[0.04em] mb-8">
            Last updated: {lastUpdated}
          </p>

          {/* Notice Box */}
          <div className="bg-white border-l-4 border-indigo border border-peri/20 rounded-r-xl p-4 md:p-5 mb-10 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="font-mono text-[10px] text-indigo font-bold uppercase tracking-wider bg-indigo/10 px-2 py-0.5 rounded shrink-0 mt-0.5">
                Notice
              </span>
              <p className="text-ink/80 text-[13px] leading-relaxed font-medium">
                {notice}
              </p>
            </div>
          </div>

          {intro && (
            <p className="text-ink/80 text-[16px] md:text-[17px] leading-relaxed mb-10 pb-6 border-b border-peri/15 font-medium">
              {intro}
            </p>
          )}
        </Reveal>

        <div className="legal-content space-y-10 text-ink/75 text-[15px] md:text-[16px] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
