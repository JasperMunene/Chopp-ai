"use client";

import type { Clip } from "@prisma/client";
import { Download, Loader2, Play, Share2, MoreHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { getClipPlayUrl } from "~/actions/generation";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { formatDistanceToNow } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

function ClipCard({ clip }: { clip: Clip }) {
  const [playUrl, setPlayUrl] = useState<string | null>(null);
  const [isLoadingUrl, setIsLoadingUrl] = useState(true);

  useEffect(() => {
    async function fetchPlayUrl() {
      try {
        const result = await getClipPlayUrl(clip.id);
        if (result.succes && result.url) {
          setPlayUrl(result.url);
        } else if (result.error) {
          console.error("Failed to get play url: " + result.error);
        }
      } catch {
      } finally {
        setIsLoadingUrl(false);
      }
    }

    void fetchPlayUrl();
  }, [clip.id]);

  const handleDownload = () => {
    if (playUrl) {
      const link = document.createElement("a");
      link.href = playUrl;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-0">
        {/* Video Container */}
        <div className="relative aspect-video bg-gradient-to-br from-muted/50 to-muted overflow-hidden">
          {isLoadingUrl ? (
            <div className="flex h-full w-full items-center justify-center">
              <Loader2 className="text-muted-foreground h-8 w-8 animate-spin" />
            </div>
          ) : playUrl ? (
            <video
              src={playUrl}
              controls
              preload="metadata"
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Play className="text-muted-foreground h-10 w-10 opacity-50" />
            </div>
          )}
          
          {/* Status Badge */}
          <Badge 
            className="absolute top-2 right-2 bg-green-500/10 text-green-500 border-green-500/20"
            variant="outline"
          >
            Ready
          </Badge>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold truncate mb-2">
            Clip {clip.id.slice(-8)}
          </h3>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <span>{formatDistanceToNow(clip.createdAt, { addSuffix: true })}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button size="sm" className="flex-1" disabled={!playUrl}>
              <Play className="mr-2 h-3 w-3" />
              Preview
            </Button>
            <Button size="sm" variant="outline" onClick={handleDownload} disabled={!playUrl}>
              <Download className="h-3 w-3" />
            </Button>
            <Button size="sm" variant="outline" disabled={!playUrl}>
              <Share2 className="h-3 w-3" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="ghost">
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem disabled={!playUrl}>
                  Copy Link
                </DropdownMenuItem>
                <DropdownMenuItem disabled={!playUrl}>
                  Download
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  Delete Clip
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ClipDisplay({ clips }: { clips: Clip[] }) {
  if (clips.length === 0) {
    return (
      <Card className="flex h-64 items-center justify-center">
        <CardContent className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-muted flex items-center justify-center">
            <Play className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No clips yet</h3>
          <p className="text-sm text-muted-foreground">
            Upload and process a video to see your clips here
          </p>
        </CardContent>
      </Card>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {clips.map((clip) => (
        <ClipCard key={clip.id} clip={clip} />
      ))}
    </div>
  );
}