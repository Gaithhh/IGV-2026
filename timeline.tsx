"use client";

import { Calendar, Users, Trophy } from "lucide-react";

const timelineSteps = [
  {
    phase: "Weeks 1-2",
    title: "Theory & Learning",
    description:
      "Intensive workshops covering entrepreneurship fundamentals, customer discovery, and lean startup methodology.",
    icon: Calendar,
  },
  {
    phase: "Weeks 3-6",
    title: "Build & Iterate",
    description:
      "Hands-on implementation where students build real MVPs, test with users, and iterate based on feedback.",
    icon: Users,
  },
  {
    phase: "Graduation",
    title: "Demo Day",
    description:
      "Students pitch their real products or startups to a panel of judges, mentors, and peers.",
    icon: Trophy,
  },
];

export function Timeline() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center font-heading text-3xl font-bold md:text-4xl">
          How It Works
        </h2>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 transform bg-navy md:block" />

          <div className="space-y-12 md:space-y-0">
            {timelineSteps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={step.phase}
                  className={`relative flex items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-col md:justify-between`}
                >
                  {/* Content */}
                  <div
                    className={`w-full md:w-5/12 ${
                      isEven ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <div className="rounded-lg border-2 border-navy bg-white p-6 shadow-md transition-all duration-200 hover:shadow-lg hover:scale-105">
                      <div className="mb-2 flex items-center gap-2 md:justify-start">
                        <Icon className="h-5 w-5 text-navy" />
                        <span className="text-sm font-semibold text-navy">
                          {step.phase}
                        </span>
                      </div>
                      <h3 className="mb-2 font-heading text-xl font-bold">
                        {step.title}
                      </h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 transform items-center justify-center rounded-full bg-navy md:flex">
                    <div className="h-4 w-4 rounded-full bg-white" />
                  </div>

                  {/* Spacer for desktop */}
                  <div className="hidden w-5/12 md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

