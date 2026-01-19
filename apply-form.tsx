"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useTranslations } from "next-intl";

const applySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  school: z.string().min(2, "School name is required"),
  country: z.string().min(2, "Country is required"),
  age: z.string().min(1, "Age is required"),
  guardianEmail: z.string().email("Invalid guardian email address"),
  track: z.enum(["product", "marketing", "operations"], {
    required_error: "Please select a track",
  }),
  motivation: z.string().min(50, "Please provide at least 50 characters"),
  availability: z.string().min(10, "Please describe your availability"),
  honeypot: z.string().max(0, "Bot detected"),
});

type ApplyFormData = z.infer<typeof applySchema>;

export function ApplyForm() {
  const t = useTranslations("apply");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ApplyFormData>({
    resolver: zodResolver(applySchema),
    defaultValues: {
      honeypot: "",
    },
  });

  const track = watch("track");

  const onSubmit = async (data: ApplyFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Save to Supabase
      const { error } = await supabase.from("applicants").insert([
        {
          name: data.name,
          email: data.email,
          school: data.school,
          country: data.country,
          age: parseInt(data.age),
          guardian_email: data.guardianEmail,
          track: data.track,
          motivation: data.motivation,
          availability: data.availability,
          status: "pending",
        },
      ]);

      if (error) throw error;

      // Send email notification
      try {
        const notifyResponse = await fetch("/api/notify-application", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            school: data.school,
            country: data.country,
            age: data.age,
            guardianEmail: data.guardianEmail,
            track: data.track,
            motivation: data.motivation,
            availability: data.availability,
          }),
        });

        if (notifyResponse.ok) {
          console.log("✅ Email notification sent");
        }
      } catch (notifyError) {
        // Silently fail - application is already saved to Supabase
        console.log("ℹ️ Email notification skipped (application saved to Supabase)");
      }

      // Try to submit to Google Sheets (optional - won't fail if it doesn't work)
      // Applications are already saved to Supabase above, so this is just a bonus
      try {
        const sheetsResponse = await fetch("/api/submit-to-sheets", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            school: data.school,
            country: data.country,
            age: data.age,
            guardianEmail: data.guardianEmail,
            track: data.track,
            motivation: data.motivation,
            availability: data.availability,
          }),
        });

        const sheetsResult = await sheetsResponse.json();
        if (sheetsResponse.ok) {
          console.log("✅ Application also saved to Google Sheets");
        }
      } catch (sheetsError) {
        // Silently fail - Supabase already has the data
        console.log("ℹ️ Google Sheets sync skipped (data saved to Supabase)");
      }

      // Generate PDF and save to storage
      try {
        const pdfResponse = await fetch("/api/generate-application-pdf", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            school: data.school,
            country: data.country,
            age: data.age,
            guardianEmail: data.guardianEmail,
            track: data.track,
            motivation: data.motivation,
            availability: data.availability,
          }),
        });

        if (pdfResponse.ok) {
          const pdfData = await pdfResponse.json();
          console.log("✅ PDF saved:", pdfData.filename);
        }
      } catch (pdfError) {
        // Don't fail the form submission if PDF generation fails
        console.error("Failed to generate PDF:", pdfError);
      }

      setSubmitSuccess(true);
    } catch (error: any) {
      console.error("Error submitting application:", error);
      setSubmitError(
        error.message || "Failed to submit application. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="mx-auto max-w-2xl rounded-lg border-2 border-green-500 bg-green-50 p-8 text-center">
        <h2 className="mb-4 font-heading text-2xl font-bold text-green-800">
          {t("success")}
        </h2>
        <p className="text-green-700">
          We&apos;ve received your application and will review it shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-2xl space-y-6"
    >
      {/* Honeypot field */}
      <input
        type="text"
        {...register("honeypot")}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="name">
            Full Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            {...register("name")}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="email">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            aria-invalid={errors.email ? "true" : "false"}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="school">
            School <span className="text-red-500">*</span>
          </Label>
          <Input
            id="school"
            {...register("school")}
            aria-invalid={errors.school ? "true" : "false"}
          />
          {errors.school && (
            <p className="mt-1 text-sm text-red-500">{errors.school.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="country">
            Country <span className="text-red-500">*</span>
          </Label>
          <Input
            id="country"
            {...register("country")}
            aria-invalid={errors.country ? "true" : "false"}
          />
          {errors.country && (
            <p className="mt-1 text-sm text-red-500">
              {errors.country.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="age">
            Age <span className="text-red-500">*</span>
          </Label>
          <Input
            id="age"
            type="number"
            min="14"
            max="18"
            {...register("age")}
            aria-invalid={errors.age ? "true" : "false"}
          />
          {errors.age && (
            <p className="mt-1 text-sm text-red-500">{errors.age.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="guardianEmail">
            Guardian Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="guardianEmail"
            type="email"
            {...register("guardianEmail")}
            aria-invalid={errors.guardianEmail ? "true" : "false"}
          />
          {errors.guardianEmail && (
            <p className="mt-1 text-sm text-red-500">
              {errors.guardianEmail.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="track">
          Track <span className="text-red-500">*</span>
        </Label>
        <Select
          value={track}
          onValueChange={(value) => setValue("track", value as any)}
        >
          <SelectTrigger
            id="track"
            aria-invalid={errors.track ? "true" : "false"}
          >
            <SelectValue placeholder="Select a track" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="product">Product</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
            <SelectItem value="operations">Operations</SelectItem>
          </SelectContent>
        </Select>
        {errors.track && (
          <p className="mt-1 text-sm text-red-500">{errors.track.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="motivation">
          Why do you want to join IGV? <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="motivation"
          rows={4}
          {...register("motivation")}
          aria-invalid={errors.motivation ? "true" : "false"}
        />
        {errors.motivation && (
          <p className="mt-1 text-sm text-red-500">
            {errors.motivation.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="availability">
          Availability (hours per week) <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="availability"
          rows={3}
          {...register("availability")}
          aria-invalid={errors.availability ? "true" : "false"}
        />
        {errors.availability && (
          <p className="mt-1 text-sm text-red-500">
            {errors.availability.message}
          </p>
        )}
      </div>

      {submitError && (
        <div className="rounded-lg bg-red-50 p-4 text-red-800">
          {submitError}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}
