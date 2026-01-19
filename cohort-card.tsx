"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { Calendar, Users, ArrowRight } from "lucide-react";
import { format } from "date-fns";

interface CohortCardProps {
  id: string;
  name: string;
  slug: string;
  startDate: string;
  endDate: string;
  description: string;
  status: "upcoming" | "active" | "completed";
  mentorCount?: number;
}

export function CohortCard({
  name,
  slug,
  startDate,
  endDate,
  description,
  status,
  mentorCount = 0,
}: CohortCardProps) {
  const statusColors = {
    upcoming: "bg-blue-100 text-blue-800",
    active: "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
  };

  return (
    <Card className="border-2 transition-all duration-200 hover:shadow-lg hover:scale-105">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="font-heading">{name}</CardTitle>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusColors[status]}`}
          >
            {status}
          </span>
        </div>
        <CardDescription className="mt-2">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>
              {format(new Date(startDate), "MMM d, yyyy")} -{" "}
              {format(new Date(endDate), "MMM d, yyyy")}
            </span>
          </div>
          {mentorCount > 0 && (
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>{mentorCount} mentors</span>
            </div>
          )}
        </div>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/cohorts/${slug}`}>
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

