"use client";

import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { ArrowRight } from "lucide-react";

type CTABannerProps = {
  title?: string;
  description?: string;
  primaryText?: string;
  primaryHref?: string;
};

export function CTABanner({
  title = "Ready to build something that lasts?",
  description = "Whether you\u2019re starting a new project or untangling a system that has grown beyond what it was designed to handle, we\u2019re straightforward to work with. Tell us what you\u2019re building and we\u2019ll tell you if we\u2019re the right team for it.",
  primaryText = "Book a Call",
  primaryHref = "/contact",
}: CTABannerProps) {
  return (
    <section className="py-24">
      <div className="container-wide">
        <ScrollReveal direction="scale">
          <div className="relative rounded-2xl border border-border bg-surface-2 px-8 py-20 text-center md:px-16 overflow-hidden">
            {/* Aurora glow */}
            <div className="aurora" />

            <div className="relative z-10">
              <TextReveal
                as="h2"
                className="text-3xl font-bold tracking-tight text-text md:text-4xl lg:text-5xl"
                splitBy="words"
                stagger={0.05}
              >
                {title}
              </TextReveal>

              <ScrollReveal delay={0.3}>
                <p className="mx-auto mt-5 max-w-2xl text-base text-muted md:text-lg leading-relaxed">
                  {description}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <div className="mt-10">
                  <MagneticWrap strength={0.15} className="inline-block">
                    <Button href={primaryHref} size="lg" className="glow-border">
                      {primaryText} <ArrowRight className="h-4 w-4" />
                    </Button>
                  </MagneticWrap>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
