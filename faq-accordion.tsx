"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Who can apply to IGV?",
    answer:
      "IGV is open to high school students (ages 14-18) from anywhere in the world who are passionate about entrepreneurship and building real products.",
  },
  {
    question: "Is the program free?",
    answer:
      "Yes, IGV is completely free for all accepted students. We believe entrepreneurship education should be accessible to everyone.",
  },
  {
    question: "What time commitment is required?",
    answer:
      "The program runs for 6-8 weeks total: 2 weeks of theory (5-7 hours/week) and 4-6 weeks of building (10-15 hours/week).",
  },
  {
    question: "Do I need prior experience?",
    answer:
      "No prior experience is required! IGV is designed for beginners. Our student mentors will guide you through every step.",
  },
  {
    question: "What tracks are available?",
    answer:
      "We offer three tracks: Product (building the product), Marketing (growth and user acquisition), and Operations (business development and strategy).",
  },
  {
    question: "What happens after graduation?",
    answer:
      "After demo day, you'll have a real product or startup, connections with mentors and peers, and access to our alumni network for continued support.",
  },
];

export function FAQAccordion() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center font-heading text-3xl font-bold md:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-heading">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}




