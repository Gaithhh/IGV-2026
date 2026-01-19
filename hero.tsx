"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function Hero() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative overflow-hidden bg-navy bg-[linear-gradient(to_bottom_right,#0A1628_0%,#0D1B2A_50%,#1B263B_100%)] py-20 text-white">
      {/* Blue hue overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-blue-800/15 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 font-heading text-4xl font-bold leading-tight sm:text-5xl md:text-6xl text-white">
            {t("title")}
          </h1>
          <p className="mb-8 text-xl text-white/90 sm:text-2xl">
            {t("subtitle")}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-white text-navy hover:bg-white/90 shadow-lg"
            >
              <Link href="/apply">{t("apply")}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-navy shadow-lg"
            >
              <Link href="/syllabus.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                {t("syllabus")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

