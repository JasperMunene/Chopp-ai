"use client";

import { Card, CardContent, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Play, 
  Download, 
  MoreHorizontal, 
  Clock, 
  Calendar,
  Scissors,
  Eye
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";

interface Project {
  id: string;
  s3Key: string;
  filename: string;
  status: string;
  clipsCount: number;
  createdAt: Date;
  duration?: number;
  thumbnailUrl?: string;
}

interface RecentProjectsGridProps {
  projects: Project[];
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "processed":
      return "bg-green-500/10 text-green-500 border-green-500/20";
    case "processing":
      return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    case "queued":
      return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    case "failed":
      return "bg-red-500/10 text-red-500 border-red-500/20";
    case "no credits":
      return "bg-red-500/10 text-red-500 border-red-500/20";
    default:
      return "bg-gray-500/10 text-gray-500 border-gray-500/20";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "processed":
      return "Completed";
    case "processing":
      return "Processing";
    case "queued":
      return "In Queue";
    case "failed":
      return "Failed";
    case "no credits":
      return "No Credits";
    default:
      return status;
  }
};

const formatDuration = (seconds?: number) => {
  if (!seconds) return "Unknown";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export function RecentProjectsGrid({ projects }: RecentProjectsGridProps) {
  if (projects.length === 0) {
    return (
      <Card className="flex h-64 items-center justify-center">
        <CardContent className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-muted flex items-center justify-center">
            <Play className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No projects yet</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Upload your first podcast to get started
          </p>
          <Button asChild>
            <Link href="/dashboard/upload">Upload Video</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Card key={project.id} className="group overflow-hidden transition-all hover:shadow-md">
          <CardContent className="p-0">
            {/* Thumbnail */}
            <div className="relative aspect-video bg-gradient-to-br from-muted/50 to-muted overflow-hidden">
              {project.thumbnailUrl ? (
                <img
                  src={project.thumbnailUrl}
                  alt={project.filename}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Play className="h-12 w-12 text-muted-foreground/50" />
                </div>
              )}
              
              {/* Status Badge */}
              <Badge 
                className={`absolute top-2 right-2 ${getStatusColor(project.status)}`}
                variant="outline"
              >
                {getStatusText(project.status)}
              </Badge>

              {/* Duration */}
              {project.duration && (
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {formatDuration(project.duration)}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold truncate mb-2" title={project.filename}>
                {project.filename}
              </h3>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDistanceToNow(project.createdAt, { addSuffix: true })}
                </div>
                <div className="flex items-center gap-1">
                  <Scissors className="h-3 w-3" />
                  {project.clipsCount} clips
                </div>
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-4 pt-0 flex gap-2">
            {project.status === "processed" && project.clipsCount > 0 ? (
              <>
                <Button size="sm" className="flex-1" asChild>
                  <Link href={`/dashboard/clips?project=${project.id}`}>
                    <Eye className="mr-2 h-4 w-4" />
                    View Clips
                  </Link>
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Button size="sm" className="flex-1" disabled>
                {project.status === "processing" ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : project.status === "queued" ? (
                  <>
                    <Clock className="mr-2 h-4 w-4" />
                    In Queue
                  </>
                ) : (
                  "No clips available"
                )}
              </Button>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="ghost">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </DropdownMenuItem>
                {project.status === "processed" && (
                  <DropdownMenuItem>
                    <Download className="mr-2 h-4 w-4" />
                    Download All
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem className="text-destructive">
                  Delete Project
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
