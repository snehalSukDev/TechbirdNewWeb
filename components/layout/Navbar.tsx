"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";

const services = [
  { name: "AI Solutions", href: "/services/ai-solutions" },
  { name: "ERP Implementation", href: "/services/erp-implementation" },
  { name: "Web Development", href: "/services/web-development" },
  { name: "Cloud & DevOps", href: "/services/cloud-devops" },
  { name: "2D & 3D Animation", href: "/services/animation" },
  { name: "Digital Marketing", href: "/services/digital-marketing" },
];

const products = [
  { name: "HRMS", href: "/products/hrms" },
  { name: "Practice Management", href: "/products/practice-management" },
  { name: "Visitor Management", href: "/products/visitor-management" },
  { name: "Document Management", href: "/products/dms" },
  { name: "Litigation Management", href: "/products/litigation-management" },
  { name: "Travel & Expense", href: "/products/travel-expense" },
  { name: "E-commerce", href: "/products/ecommerce" },
  { name: "Lead & Sales Automation", href: "/products/lead-sales-automation" },
  { name: "Financial Market", href: "/products/financial-market" },
];

const industries = [
  { name: "Manufacturing", href: "/industries/manufacturing" },
  { name: "Retail & E-Commerce", href: "/industries/retail-ecommerce" },
  { name: "Legal & Finance", href: "/industries/legal-finance" },
  { name: "BPO", href: "/industries/bpo" },
  { name: "IT & Technology", href: "/industries/it-technology" },
];

type DropdownProps = {
  label: string;
  href: string;
  items: { name: string; href: string }[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
};

function NavDropdown({ label, href, items, isOpen, onOpen, onClose }: DropdownProps) {
  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <Link
        href={href}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-text"
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </Link>
      <div
        className={`absolute left-0 top-full pt-1 transition-all duration-200 ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="w-60 rounded-xl border border-border bg-surface/95 backdrop-blur-xl p-2 shadow-lg">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-text"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Entrance animation ── */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .querySelectorAll("[data-nav-logo],[data-nav-link],[data-nav-cta],[data-nav-mobile]")
        .forEach((el) => {
          (el as HTMLElement).style.opacity = "1";
          (el as HTMLElement).style.transform = "none";
        });
      return;
    }

    let cleanup: (() => void) | undefined;

    async function animate() {
      try {
        const { gsap } = await import("gsap");
        const tl = gsap.timeline({ delay: 0.05 });

        tl.fromTo(
          "[data-nav-logo]",
          { opacity: 0, x: -14 },
          { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" }
        );

        tl.fromTo(
          "[data-nav-link]",
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" },
          "-=0.25"
        );

        tl.fromTo(
          "[data-nav-cta]",
          { opacity: 0, scale: 0.88 },
          { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" },
          "-=0.1"
        );

        tl.fromTo(
          "[data-nav-mobile]",
          { opacity: 0 },
          { opacity: 1, duration: 0.35 },
          "-=0.3"
        );

        cleanup = () => tl.kill();
      } catch {
        document
          .querySelectorAll("[data-nav-logo],[data-nav-link],[data-nav-cta],[data-nav-mobile]")
          .forEach((el) => {
            (el as HTMLElement).style.opacity = "1";
            (el as HTMLElement).style.transform = "none";
          });
      }
    }

    animate();
    return () => cleanup?.();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-surface/70 backdrop-blur-xl shadow-sm"
          : "border-b border-transparent bg-transparent backdrop-blur-sm"
      }`}
    >
      <nav className="container-wide flex h-16 items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          aria-label="TechBird Home"
          data-nav-logo
          style={{ opacity: 0 }}
        >
          <Image
            src="/logo-icon.png"
            alt="TechBird"
            width={32}
            height={32}
            className="transition-transform duration-300 group-hover:scale-110"
          />
          <span className="text-lg font-semibold font-display tracking-tight text-text">
            TechBird
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          <div data-nav-link style={{ opacity: 0 }}>
            <NavDropdown
              label="Services"
              href="/services"
              items={services}
              isOpen={openDropdown === "services"}
              onOpen={() => setOpenDropdown("services")}
              onClose={() => setOpenDropdown(null)}
            />
          </div>
          <div data-nav-link style={{ opacity: 0 }}>
            <NavDropdown
              label="Products"
              href="/products"
              items={products}
              isOpen={openDropdown === "products"}
              onOpen={() => setOpenDropdown("products")}
              onClose={() => setOpenDropdown(null)}
            />
          </div>
          <div data-nav-link style={{ opacity: 0 }}>
            <NavDropdown
              label="Industries"
              href="/industries"
              items={industries}
              isOpen={openDropdown === "industries"}
              onOpen={() => setOpenDropdown("industries")}
              onClose={() => setOpenDropdown(null)}
            />
          </div>
          <Link
            href="/work"
            data-nav-link
            style={{ opacity: 0 }}
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-text"
          >
            Work
          </Link>
          <Link
            href="/about"
            data-nav-link
            style={{ opacity: 0 }}
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-text"
          >
            About
          </Link>
          <Link
            href="/blog"
            data-nav-link
            style={{ opacity: 0 }}
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-text"
          >
            Blog
          </Link>
        </div>

        {/* Desktop right side */}
        <div className="hidden items-center gap-3 lg:flex" data-nav-cta style={{ opacity: 0 }}>
          <ThemeToggle />
          <Button href="/contact" size="sm">
            Get in Touch
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 lg:hidden" data-nav-mobile style={{ opacity: 0 }}>
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border transition-colors hover:bg-surface-2"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          mobileOpen ? "max-h-[85vh] border-t border-border" : "max-h-0"
        }`}
      >
        <div className="bg-surface/95 backdrop-blur-xl p-4 overflow-y-auto max-h-[80vh]">
          <div className="flex flex-col gap-1">
            {/* Services */}
            <p className="rounded-lg px-3 py-2.5 text-sm font-semibold text-text">
              Services
            </p>
            {services.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-6 py-2 text-sm text-muted"
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            {/* Products */}
            <p className="mt-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-text">
              Products
            </p>
            {products.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-6 py-2 text-sm text-muted"
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            {/* Industries */}
            <p className="mt-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-text">
              Industries
            </p>
            {industries.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-6 py-2 text-sm text-muted"
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            {/* Direct links */}
            <div className="mt-2 border-t border-border pt-2">
              <Link
                href="/work"
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text"
                onClick={() => setMobileOpen(false)}
              >
                Work
              </Link>
              <Link
                href="/about"
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text"
                onClick={() => setMobileOpen(false)}
              >
                About
              </Link>
              <Link
                href="/blog"
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text"
                onClick={() => setMobileOpen(false)}
              >
                Blog
              </Link>
            </div>

            <div className="mt-3 border-t border-border pt-3">
              <Button
                href="/contact"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
