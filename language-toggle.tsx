"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const newLocale = locale === "en" ? "ar" : "en";
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLocale}
      aria-label={`Switch to ${locale === "en" ? "Arabic" : "English"}`}
      className="text-white hover:bg-navy-light"
    >
      <Globe className="h-5 w-5" />
      <span className="ml-2 text-sm">{locale === "en" ? "AR" : "EN"}</span>
    </Button>
  );
}

