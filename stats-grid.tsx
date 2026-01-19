"use client";

import { Users, Globe, Rocket } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "170+",
    label: "Students",
  },
  {
    icon: Globe,
    value: "13+",
    label: "Countries",
  },
  {
    icon: Rocket,
    value: "7+",
    label: "Projects Launched",
  },
];

export function StatsGrid() {
  return (
    <section className="bg-navy bg-[linear-gradient(to_right,#0A1628_0%,#0D1B2A_50%,#1B263B_100%)] py-16 text-white relative overflow-hidden">
      {/* Blue hue overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-blue-800/15 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-8 md:grid-cols-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center transition-transform duration-200 hover:scale-105">
                <div className="mb-4 flex justify-center">
                  <Icon className="h-12 w-12 text-white" />
                </div>
                <div className="mb-2 font-heading text-4xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-lg text-white/90">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

