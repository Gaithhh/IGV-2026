"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/language-toggle";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("home") },
    { href: "/program", label: t("program") },
    { href: "/cohorts", label: t("cohorts") },
    { href: "/showcase", label: t("showcase") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-navy-light bg-navy shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 transition-transform duration-200 hover:scale-105">
            <img 
              src="/logo.svg" 
              alt="Indira Global Ventures" 
              className="h-10 w-auto"
            />
            <span className="font-heading text-xl font-bold text-white hidden sm:inline">IGV</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium text-white transition-all duration-200 hover:text-white/80 hover:scale-105",
                  pathname === item.href && "text-white underline"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <LanguageToggle />
            <Button
              asChild
              variant="secondary"
              className="hidden bg-white text-navy hover:bg-white/90 md:inline-flex"
            >
              <Link href="/apply">{t("apply")}</Link>
            </Button>
            <button
              className="md:hidden text-white transition-transform duration-200 hover:scale-110"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "block rounded-md px-3 py-2 text-base font-medium text-white transition-all duration-200 hover:bg-navy-light hover:scale-105",
                    pathname === item.href && "bg-navy-lighter"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                asChild
                variant="secondary"
                className="mt-2 w-full bg-white text-navy hover:bg-white/90"
              >
                <Link href="/apply" onClick={() => setMobileMenuOpen(false)}>
                  {t("apply")}
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

