"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Track, Cohort 2024",
    quote:
      "IGV gave me the confidence to build and launch my first product. The peer mentorship was incredible.",
    avatar: "SC",
  },
  {
    name: "Ahmed Hassan",
    role: "Marketing Track, Cohort 2024",
    quote:
      "I learned more in 6 weeks at IGV than in a year of business classes. Real experience, real results.",
    avatar: "AH",
  },
  {
    name: "Emma Rodriguez",
    role: "Operations Track, Cohort 2023",
    quote:
      "The demo day was life-changing. I pitched my startup and got my first investor interest that day.",
    avatar: "ER",
  },
];

export function Testimonials() {
  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center font-heading text-3xl font-bold md:text-4xl">
          What Students Say
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 transition-all duration-200 hover:shadow-lg hover:scale-105">
              <CardContent className="pt-6">
                <Quote className="mb-4 h-8 w-8 text-navy" />
                <p className="mb-4 text-gray-700">{testimonial.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white transition-transform duration-200 hover:scale-110">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

