"use client";

import { DashboardSummaryBar } from "./dashboard-summary-bar";
import { RecentProjectsGrid } from "./recent-projects-grid";
import { ClipDisplay } from "./clip-display";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Upload, TrendingUp, Activity } from "lucide-react";
import Link from "next/link";

interface ModernDashboardProps {
  uploadedFiles: {
    id: string;
    s3Key: string;
    filename: string;
    status: string;
    clipsCount: number;
    createdAt: Date;
  }[];
  clips: {
    id: string;
    s3Key: string;
    createdAt: Date;
    updatedAt: Date;
    uploadedFileId: string | null;
    userId: string;
  }[];
  credits: number;
}

export function ModernDashboard({ uploadedFiles, clips, credits }: ModernDashboardProps) {
  // Calculate stats
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const monthlyUploads = uploadedFiles.filter(file => {
    const fileDate = new Date(file.createdAt);
    return fileDate.getMonth() === currentMonth && fileDate.getFullYear() === currentYear;
  }).length;

  const monthlyClips = clips.filter(clip => {
    const clipDate = new Date(clip.createdAt);
    return clipDate.getMonth() === currentMonth && clipDate.getFullYear() === currentYear;
  }).length;

  const totalVideos = uploadedFiles.length;
  const recentProjects = uploadedFiles.slice(0, 6); // Show 6 most recent

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s what&apos;s happening with your podcast clips.
          </p>
        </div>
        <Button size="lg" asChild>
          <Link href="/dashboard/upload">
            <Upload className="mr-2 h-5 w-5" />
            Upload Video
          </Link>
        </Button>
      </div>

      {/* Summary Cards */}
      <DashboardSummaryBar
        credits={credits}
        monthlyUploads={monthlyUploads}
        monthlyClips={monthlyClips}
        totalVideos={totalVideos}
      />

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">Recent Projects</TabsTrigger>
          <TabsTrigger value="clips">All Clips</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Quick Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Processing Queue</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {uploadedFiles.filter(f => f.status === "processing" || f.status === "queued").length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Videos being processed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {uploadedFiles.length > 0 
                    ? Math.round((uploadedFiles.filter(f => f.status === "processed").length / uploadedFiles.length) * 100)
                    : 0}%
                </div>
                <p className="text-xs text-muted-foreground">
                  Videos processed successfully
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Clips per Video</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {uploadedFiles.length > 0 
                    ? Math.round(clips.length / uploadedFiles.length * 10) / 10
                    : 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  Clips generated per upload
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Projects and Clips */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Recent Projects */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Projects</CardTitle>
                    <CardDescription>
                      Your latest podcast uploads
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="#" onClick={() => {
                      const projectsTab = document.querySelector('[value="projects"]')! as HTMLButtonElement;
                      projectsTab.click();
                    }}>
                      View All
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <RecentProjectsGrid projects={recentProjects.slice(0, 2)} />
              </CardContent>
            </Card>

            {/* Recent Clips */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Clips</CardTitle>
                    <CardDescription>
                      Your latest generated clips
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="#" onClick={() => {
                      const clipsTab = document.querySelector('[value="clips"]')! as HTMLButtonElement;
                      clipsTab.click();
                    }}>
                      View All
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ClipDisplay clips={clips.slice(0, 4)} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All Projects</CardTitle>
              <CardDescription>
                Manage your uploaded podcasts and view their processing status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RecentProjectsGrid projects={uploadedFiles} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clips" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Clip Library</CardTitle>
              <CardDescription>
                Browse, preview, and manage all your generated clips
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ClipDisplay clips={clips} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
