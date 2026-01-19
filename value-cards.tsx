"use client";

import { useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, Code, Presentation } from "lucide-react";

export function ValueCards() {
  const t = useTranslations("home.pillars");

  const pillars = [
    {
      key: "learn",
      icon: BookOpen,
      title: t("learn.title"),
      description: t("learn.description"),
    },
    {
      key: "build",
      icon: Code,
      title: t("build.title"),
      description: t("build.description"),
    },
    {
      key: "showcase",
      icon: Presentation,
      title: t("showcase.title"),
      description: t("showcase.description"),
    },
  ];

  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={pillar.key}
                className="border-2 transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white transition-transform duration-200 hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {pillar.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

