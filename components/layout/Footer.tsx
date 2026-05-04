"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const footerLinks = {
  services: [
    { name: "AI Solutions", href: "/services/ai-solutions" },
    { name: "ERP Implementation", href: "/services/erp-implementation" },
    { name: "Web Development", href: "/services/web-development" },
    { name: "Cloud & DevOps", href: "/services/cloud-devops" },
    { name: "2D & 3D Animation", href: "/services/animation" },
    { name: "Digital Marketing", href: "/services/digital-marketing" },
  ],
  products: [
    { name: "HRMS", href: "/products/hrms" },
    { name: "Practice Management", href: "/products/practice-management" },
    { name: "Visitor Management", href: "/products/visitor-management" },
    { name: "Document Management", href: "/products/dms" },
    { name: "Litigation Management", href: "/products/litigation-management" },
    { name: "Travel & Expense", href: "/products/travel-expense" },
    { name: "E-commerce", href: "/products/ecommerce" },
    { name: "Lead & Sales", href: "/products/lead-sales-automation" },
    { name: "Financial Market", href: "/products/financial-market" },
  ],
  industries: [
    { name: "Manufacturing", href: "/industries/manufacturing" },
    { name: "Retail & E-Commerce", href: "/industries/retail-ecommerce" },
    { name: "Legal & Finance", href: "/industries/legal-finance" },
    { name: "BPO & Call Centres", href: "/industries/bpo" },
    { name: "IT & Technology", href: "/industries/it-technology" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Work", href: "/work" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
    { name: "Careers", href: "/careers" },
  ],
};

const socials = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/techbirdit",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    href: "https://twitter.com/techbirdit",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.631L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/techbirdit",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
];

function FooterLinkColumn({
  title,
  links,
  delay,
}: {
  title: string;
  links: { name: string; href: string }[];
  delay: number;
}) {
  return (
    <ScrollReveal delay={delay}>
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-white/30">
          {title}
        </h3>
        <ul className="mt-5 space-y-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group inline-flex items-center gap-1 text-sm text-white/50 transition-colors duration-300 hover:text-white"
              >
                <span className="footer-link-dark">{link.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </ScrollReveal>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const [emailHovered, setEmailHovered] = useState(false);

  return (
    <footer className="relative overflow-hidden text-white" style={{ background: "var(--footer-bg)" }} role="contentinfo">
      {/* Top gradient border */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.8) 0.5px, transparent 0.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Top aurora */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(37,99,235,0.06) 0%, rgba(124,58,237,0.03) 40%, transparent 70%)",
        }}
      />

      {/* ── Main link columns ── */}
      <div className="container-wide relative z-10 pt-20 pb-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-7">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <ScrollReveal direction="left">
              <Link href="/" className="inline-flex items-center gap-2.5" aria-label="TechBird Home">
                <Image
                  src="/logo-icon.png"
                  alt="TechBird"
                  width={36}
                  height={36}
                />
                <span className="text-lg font-semibold font-display tracking-tight text-white">
                  TechBird
                </span>
              </Link>

              <p className="mt-4 max-w-[280px] text-sm leading-relaxed text-white/35">
                ERP implementation, AI agents, cloud infrastructure and custom
                software for enterprises that need systems they can bet on.
              </p>

              {/* Contact details */}
              <div className="mt-6 space-y-3">
                <a
                  href="mailto:info@techbirdit.in"
                  className="group flex items-center gap-2.5 text-sm text-white/40 transition-colors duration-300 hover:text-white"
                  onMouseEnter={() => setEmailHovered(true)}
                  onMouseLeave={() => setEmailHovered(false)}
                >
                  <Mail
                    className="h-3.5 w-3.5 transition-colors duration-300"
                    style={{ color: emailHovered ? "#3B82F6" : undefined }}
                  />
                  info@techbirdit.in
                </a>
                <div className="flex items-center gap-2.5 text-sm text-white/40">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>Pune, Maharashtra, India 411001</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-white/40">
                  <Phone className="h-3.5 w-3.5" />
                  <span>Available on request</span>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-6 flex gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`TechBird on ${social.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 text-white/30 transition-all duration-300 hover:border-white/20 hover:bg-white/5 hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Link columns */}
          <FooterLinkColumn title="Services" links={footerLinks.services} delay={0.08} />
          {/* Products — 2-column layout */}
          <div className="lg:col-span-2">
            <ScrollReveal delay={0.14}>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-white/30">
                  Products
                </h3>
                <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
                  {footerLinks.products.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm text-white/50 transition-colors duration-300 hover:text-white"
                    >
                      <span className="footer-link-dark">{link.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <FooterLinkColumn title="Industries" links={footerLinks.industries} delay={0.20} />
          <FooterLinkColumn title="Company" links={footerLinks.company} delay={0.26} />
        </div>
      </div>

      {/* ── Bottom bar — legal, SEO links, copyright ── */}
      <div className="relative z-10 border-t border-white/6">
        <div className="container-wide flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">
          {/* Left: copyright + legal */}
          <ScrollReveal delay={0.1}>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <p className="text-xs text-white/20">
                &copy; {year} TechBird IT Services Pvt. Ltd.
              </p>
              <span className="hidden h-3 w-px bg-white/10 md:block" />
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                <Link href="/privacy-policy" className="text-xs text-white/20 transition-colors hover:text-white/50">
                  Privacy Policy
                </Link>
                <Link href="/terms-of-service" className="text-xs text-white/20 transition-colors hover:text-white/50">
                  Terms of Service
                </Link>
                <Link href="/cookie-policy" className="text-xs text-white/20 transition-colors hover:text-white/50">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: SEO links */}
          <ScrollReveal delay={0.2} direction="right">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <Link href="/sitemap" className="text-xs text-white/20 transition-colors hover:text-white/50">
                Sitemap
              </Link>
              <a
                href="/sitemap.xml"
                className="text-xs text-white/20 transition-colors hover:text-white/50"
              >
                XML Sitemap
              </a>
              <a
                href="/robots.txt"
                className="text-xs text-white/20 transition-colors hover:text-white/50"
              >
                Robots.txt
              </a>
              <span className="hidden h-3 w-px bg-white/10 md:block" />
              <span className="text-xs text-white/12">
                IN · UK · US · UAE
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
}
