"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Video, FileText } from "lucide-react";

interface ProjectCardProps {
  id: string;
  title: string;
  oneLiner: string;
  image?: string;
  siteUrl?: string;
  videoUrl?: string;
  deckUrl?: string;
  category: string;
  badges?: string[];
}

export function ProjectCard({
  title,
  oneLiner,
  image,
  siteUrl,
  videoUrl,
  deckUrl,
  category,
  badges = [],
}: ProjectCardProps) {
  return (
    <Card className="overflow-hidden border-2 transition-all duration-200 hover:shadow-lg hover:scale-105">
      {image && (
        <div className="h-48 w-full bg-gradient-to-br from-navy to-navy-light" />
      )}
      <CardHeader>
        <div className="mb-2">
          <span className="rounded-full bg-navy/10 px-3 py-1 text-xs font-semibold text-navy">
            {category}
          </span>
        </div>
        <CardTitle className="font-heading">{title}</CardTitle>
        <CardDescription className="text-base">{oneLiner}</CardDescription>
      </CardHeader>
      <CardContent>
        {badges.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {badges.map((badge, index) => (
              <span
                key={index}
                className="rounded-full bg-muted px-2 py-1 text-xs"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {siteUrl && (
            <Button asChild variant="outline" size="sm">
              <a href={siteUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Demo
              </a>
            </Button>
          )}
          {videoUrl && (
            <Button asChild variant="outline" size="sm">
              <a href={videoUrl} target="_blank" rel="noopener noreferrer">
                <Video className="mr-2 h-4 w-4" />
                Video
              </a>
            </Button>
          )}
          {deckUrl && (
            <Button asChild variant="outline" size="sm">
              <a href={deckUrl} target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-4 w-4" />
                Deck
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

