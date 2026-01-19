"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Instagram, Linkedin, Youtube, Mail, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type NewsletterFormData = z.infer<typeof newsletterSchema>;

export function Footer() {
  const t = useTranslations("nav");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const response = await fetch("/api/newsletter-subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: data.email }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to subscribe. Please try again.");
      }

      setSubmitSuccess(true);
      reset();
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error: any) {
      console.error("Error subscribing to newsletter:", error);
      setSubmitError(error.message || "Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/logo.svg" 
                alt="Indira Global Ventures" 
                className="h-8 w-auto"
              />
              <h3 className="font-heading text-2xl font-bold">IGV</h3>
            </div>
            <p className="text-sm text-white/70">
              Student founders teaching student founders.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-white/70" />
                <a
                  href="mailto:indiraglobalventures@gmail.com"
                  className="text-sm text-white/70 hover:text-white transition-all duration-200 hover:underline break-all"
                >
                  indiraglobalventures@gmail.com
                </a>
              </div>
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/indira.g.v?igsh=MWYxYW9ndnR0N2M0Zg%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-white/70 transition-all duration-200 hover:text-white hover:scale-110"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-white/70 transition-all duration-200 hover:text-white hover:scale-110"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="text-white/70 transition-all duration-200 hover:text-white hover:scale-110"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/program"
                  className="text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  {t("program")}
                </Link>
              </li>
              <li>
                <Link
                  href="/cohorts"
                  className="text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  {t("cohorts")}
                </Link>
              </li>
              <li>
                <Link
                  href="/showcase"
                  className="text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  {t("showcase")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block">
                  {t("about")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/apply" className="text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block">
                  {t("apply")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/70 transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                >
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 font-semibold">Newsletter</h4>
            <p className="mb-4 text-sm text-white/70">
              Stay updated with IGV news and upcoming cohorts.
            </p>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
              <div className="flex space-x-2">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Your email"
                    className="bg-navy-light text-white placeholder:text-white/50 border-navy-lighter"
                    aria-label="Email address"
                    aria-invalid={errors.email ? "true" : "false"}
                    {...register("email")}
                  />
                </div>
                <Button
                  type="submit"
                  size="icon"
                  className="bg-white text-navy hover:bg-white/90 shrink-0"
                  aria-label="Subscribe"
                  disabled={isSubmitting}
                >
                  {submitSuccess ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </Button>
              </div>
              {errors.email && (
                <p className="text-sm text-red-400">{errors.email.message}</p>
              )}
              {submitError && (
                <p className="text-sm text-red-400">{submitError}</p>
              )}
              {submitSuccess && (
                <p className="text-sm text-green-400">
                  Successfully subscribed! Check your email.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-8 border-t border-navy-light pt-8 text-center text-sm text-white/70">
          <p className="mb-2">
            &copy; {new Date().getFullYear()} Indira Global Ventures. All rights
            reserved.
          </p>
          <p>
            <a
              href="mailto:indiraglobalventures@gmail.com"
              className="hover:text-white hover:underline transition-all duration-200"
            >
              indiraglobalventures@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

