"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";

type FAQ = {
  question: string;
  answer: string;
};

export function FAQSection({
  faqs,
  title = "Frequently Asked Questions",
}: {
  faqs: FAQ[];
  title?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Split title into two lines at the word "Asked" for visual interest
  const titleWords = title.split(" ");

  return (
    <section className="py-24 bg-surface">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left column — sticky heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <ScrollReveal>
              <p className="text-sm font-medium uppercase tracking-widest text-subtle">
                FAQ
              </p>
            </ScrollReveal>
            <TextReveal
              as="h2"
              className="mt-3 text-3xl font-bold tracking-tight text-text md:text-4xl lg:text-5xl"
              splitBy="words"
              stagger={0.06}
            >
              {title}
            </TextReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-4 text-base text-muted leading-relaxed">
                Can&apos;t find what you&apos;re looking for? Reach out and
                we&apos;ll get back to you within one working day.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="mt-6">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue transition-colors hover:text-cyan"
                >
                  Ask us directly
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right column — accordion */}
          <div className="lg:col-span-8">
            <div className="space-y-0 divide-y divide-border rounded-2xl border border-border bg-surface overflow-hidden">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <ScrollReveal key={i} delay={i * 0.06}>
                    <div
                      className={`transition-colors duration-300 ${
                        isOpen ? "bg-surface" : "hover:bg-surface-2/50"
                      }`}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : i)}
                        className="flex w-full items-start gap-4 px-6 py-5 text-left cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        {/* Number */}
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-surface-2 font-mono text-xs font-medium text-subtle transition-colors duration-300 group-hover:text-text">
                          {String(i + 1).padStart(2, "0")}
                        </span>

                        {/* Question */}
                        <span
                          className={`flex-1 text-sm font-medium transition-colors duration-300 ${
                            isOpen ? "text-text" : "text-muted"
                          }`}
                        >
                          {faq.question}
                        </span>

                        {/* Toggle icon */}
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-all duration-300 ${
                            isOpen
                              ? "bg-blue text-white rotate-0"
                              : "bg-surface-2 text-subtle rotate-0"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>

                      {/* Answer with smooth height animation */}
                      <div
                        className="accordion-content"
                        data-open={isOpen ? "true" : "false"}
                      >
                        <div className="accordion-inner">
                          <div className="px-6 pb-6 pl-[4.25rem]">
                            <p className="text-sm leading-relaxed text-muted">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
