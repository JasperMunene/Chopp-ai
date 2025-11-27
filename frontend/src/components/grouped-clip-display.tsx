"use client";

import { useState, useEffect, useRef } from "react";
import type { Clip } from "@prisma/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  ChevronDown, 
  ChevronRight, 
  Video, 
  Calendar,
  Download,
  Play,
  Pause,
  Loader2, 
  Share2, 
  MoreHorizontal
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { downloadAllClips as bulkDownload } from "~/actions/clips";
import { toast } from "sonner";
import { getClipPlayUrl } from "~/actions/generation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

type ClipWithUploadedFile = Clip & {
  uploadedFile: {
    id: string;
    displayName: string | null;
    createdAt: Date;
  } | null;
};

interface GroupedClipDisplayProps {
  clips: ClipWithUploadedFile[];
}

// Simple ClipCard component
function ClipCard({ clip }: { clip: ClipWithUploadedFile }) {
  const [playUrl, setPlayUrl] = useState<string | null>(null);
  const [isLoadingUrl, setIsLoadingUrl] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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
        // Handle error silently
      } finally {
        setIsLoadingUrl(false);
      }
    }

    fetchPlayUrl().catch(() => {
      // Handle error silently
    });
  }, [clip.id]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {
          // Handle play error silently
        });
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleDownload = async () => {
    if (!playUrl) {
      toast.error("Video not ready for download");
      return;
    }

    try {
      const link = document.createElement("a");
      link.href = playUrl;
      link.download = `clip-${clip.id.slice(-8)}.mp4`;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success("Download started");
    } catch {
      toast.error("Failed to download clip");
    }
  };

  const handleShare = async () => {
    if (!playUrl) {
      toast.error("Video not ready for sharing");
      return;
    }

    try {
      if (navigator.share) {
        await navigator.share({
          title: `Clip ${clip.id.slice(-8)}`,
          url: playUrl,
        });
      } else {
        await navigator.clipboard.writeText(playUrl);
        toast.success("Link copied to clipboard");
      }
    } catch {
      toast.error("Failed to share clip");
    }
  };

  return (
    <div className="group relative">
      {/* Floating Action Buttons */}
      <div className="absolute -top-2 -right-2 z-10 flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <Button 
          size="sm" 
          className="h-8 w-8 rounded-full p-0 bg-black/80 hover:bg-black text-white border-0 shadow-lg backdrop-blur-sm"
          onClick={handleShare}
          disabled={!playUrl}
        >
          <Share2 className="h-3 w-3" />
        </Button>
        <Button 
          size="sm" 
          className="h-8 w-8 rounded-full p-0 bg-black/80 hover:bg-black text-white border-0 shadow-lg backdrop-blur-sm"
          onClick={handleDownload} 
          disabled={!playUrl}
        >
          <Download className="h-3 w-3" />
        </Button>
      </div>

      {/* Main Card */}
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg border-0">
        <div className="relative">
          {/* Vertical Video Container */}
          <div 
            className="relative aspect-[9/16] bg-muted overflow-hidden cursor-pointer"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onClick={handlePlayPause}
          >
            {isLoadingUrl ? (
              <div className="flex h-full w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : playUrl ? (
              <>
                <video
                  ref={videoRef}
                  src={playUrl}
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                />
                
                {/* Play/Pause Circle Overlay */}
                {isHovering && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-200">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white/90 hover:bg-white shadow-xl transition-all duration-200">
                      {isPlaying ? (
                        <Pause className="h-6 w-6 text-black" />
                      ) : (
                        <Play className="h-6 w-6 text-black ml-1" />
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <div className="text-center">
                  <Play className="h-12 w-12 mx-auto mb-2 text-muted-foreground opacity-30" />
                  <p className="text-xs text-muted-foreground">Video not available</p>
                </div>
              </div>
            )}
            
            {/* Status Badge */}
            <div className={`absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md ${
              playUrl 
                ? "bg-emerald-500/90 text-white" 
                : isLoadingUrl 
                ? "bg-amber-500/90 text-white"
                : "bg-red-500/90 text-white"
            }`}>
              <div className={`w-2 h-2 rounded-full bg-white ${
                playUrl ? "animate-pulse" : isLoadingUrl ? "animate-spin" : ""
              }`}></div>
              <span className="text-xs font-medium">
                {playUrl ? "Ready" : isLoadingUrl ? "Processing" : "Error"}
              </span>
            </div>

            {/* Clip ID Badge */}
            <div className="absolute bottom-3 left-3 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm">
              <span className="text-xs font-mono text-white font-semibold">
                #{clip.id.slice(-6).toUpperCase()}
              </span>
            </div>

            {/* Time Badge */}
            <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm">
              <span className="text-xs text-white/90">
                {formatDistanceToNow(clip.createdAt, { addSuffix: true })}
              </span>
            </div>
          </div>

          {/* Bottom Action Bar - Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent backdrop-blur-sm">
            <div className="flex items-center justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="h-8 w-8 p-0 text-white hover:bg-white/20"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem 
                    onClick={() => playUrl && window.open(playUrl, '_blank')} 
                    disabled={!playUrl}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    View Full Screen
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleDownload} disabled={!playUrl}>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleShare} disabled={!playUrl}>
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    Delete Clip
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function GroupedClipDisplay({ clips }: GroupedClipDisplayProps) {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  // Group clips by uploaded file
  const groupedClips = clips.reduce((groups, clip) => {
    const fileId = clip.uploadedFileId || 'ungrouped';
    const fileName = clip.uploadedFile?.displayName || 'Unknown Video';
    const fileDate = clip.uploadedFile?.createdAt || clip.createdAt;
    
    if (!groups[fileId]) {
      groups[fileId] = {
        fileName,
        fileDate,
        clips: [],
      };
    }
    groups[fileId].clips.push(clip);
    return groups;
  }, {} as Record<string, { fileName: string; fileDate: Date; clips: ClipWithUploadedFile[] }>);

  const toggleGroup = (groupId: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupId)) {
      newExpanded.delete(groupId);
    } else {
      newExpanded.add(groupId);
    }
    setExpandedGroups(newExpanded);
  };

  const downloadAllClips = async (clips: ClipWithUploadedFile[]) => {
    const clipIds = clips.map(c => c.id);
    
    try {
      toast.loading("Preparing downloads...");
      const result = await bulkDownload(clipIds);
      
      if (result.success && result.downloads) {
        result.downloads.forEach((download, index) => {
          if (download.url) {
            setTimeout(() => {
              const link = document.createElement("a");
              link.href = download.url!;
              link.download = `clip-${download.id.slice(-8)}.mp4`;
              link.style.display = "none";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }, index * 500);
          }
        });
        
        toast.success(`Started downloading ${result.downloads.length} clips`);
      } else {
        toast.error(result.error || "Failed to prepare downloads");
      }
    } catch {
      toast.error("Failed to download clips");
    }
  };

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
    <div className="space-y-6">
      {Object.entries(groupedClips).map(([groupId, group]) => {
        const isExpanded = expandedGroups.has(groupId);
        
        return (
          <Card key={groupId} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleGroup(groupId)}
                    className="h-8 w-8 p-0"
                  >
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                      <Video className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{group.fileName}</CardTitle>
                      <CardDescription className="flex items-center gap-1 text-xs">
                        <Calendar className="h-3 w-3" />
                        {formatDistanceToNow(group.fileDate, { addSuffix: true })}
                      </CardDescription>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    {group.clips.length} clip{group.clips.length !== 1 ? 's' : ''}
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadAllClips(group.clips)}
                    disabled={group.clips.length === 0}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download All
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            {isExpanded && (
              <>
                <Separator />
                <CardContent className="pt-6">
                  <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                    {group.clips.map((clip) => (
                      <ClipCard key={clip.id} clip={clip} />
                    ))}
                  </div>
                </CardContent>
              </>
            )}
          </Card>
        );
      })}
    </div>
  );
}