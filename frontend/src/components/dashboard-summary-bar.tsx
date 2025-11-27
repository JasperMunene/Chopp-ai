"use client";

import { Card, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Upload, Video, Scissors, TrendingUp } from "lucide-react";
import Link from "next/link";
import { cn } from "~/lib/utils";

interface DashboardSummaryBarProps {
  credits: number;
  maxCredits?: number;
  monthlyUploads: number;
  monthlyClips: number;
  totalVideos: number;
}

export function DashboardSummaryBar({
  credits,
  maxCredits = 100,
  monthlyUploads,
  monthlyClips,
  totalVideos,
}: DashboardSummaryBarProps) {
  const creditPercentage = (credits / maxCredits) * 100;
  const isLowCredits = credits < 10;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Credits Card */}
      <Card className="relative overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Credits Remaining
              </p>
              <div className="flex items-baseline space-x-2">
                <p className="text-2xl font-bold">{credits}</p>
                <p className="text-sm text-muted-foreground">/ {maxCredits}</p>
              </div>
            </div>
            <div className={`rounded-full p-2 ${isLowCredits ? 'bg-destructive/10' : 'bg-primary/10'}`}>
              <TrendingUp className={`h-4 w-4 ${isLowCredits ? 'text-destructive' : 'text-primary'}`} />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Progress 
              value={creditPercentage} 
              className={cn("h-2", isLowCredits && "[&>[data-slot=progress-indicator]]:bg-destructive")}
            />
            {isLowCredits && (
              <Button size="sm" className="w-full" asChild>
                <Link href="/dashboard/billing">
                  Refill Credits
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Monthly Uploads */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                This Month
              </p>
              <p className="text-2xl font-bold">{monthlyUploads}</p>
              <p className="text-xs text-muted-foreground">Videos uploaded</p>
            </div>
            <div className="rounded-full bg-blue-500/10 p-2">
              <Upload className="h-4 w-4 text-blue-500" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Clips */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Clips Generated
              </p>
              <p className="text-2xl font-bold">{monthlyClips}</p>
              <p className="text-xs text-muted-foreground">This month</p>
            </div>
            <div className="rounded-full bg-green-500/10 p-2">
              <Scissors className="h-4 w-4 text-green-500" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Upload */}
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Total Videos
              </p>
              <p className="text-2xl font-bold">{totalVideos}</p>
              <p className="text-xs text-muted-foreground">All time</p>
            </div>
            <div className="rounded-full bg-primary/10 p-2">
              <Video className="h-4 w-4 text-primary" />
            </div>
          </div>
          <Button size="sm" className="mt-4 w-full" asChild>
            <Link href="/dashboard/upload">
              <Upload className="mr-2 h-4 w-4" />
              Upload Video
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
