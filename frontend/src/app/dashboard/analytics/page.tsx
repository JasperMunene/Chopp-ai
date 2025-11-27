"use server";

import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Progress } from "~/components/ui/progress";
import { Badge } from "~/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  Video,
  Scissors,
} from "lucide-react";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { formatDistanceToNow, startOfMonth, endOfMonth } from "date-fns";

export default async function AnalyticsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const userData = await db.user.findUniqueOrThrow({
    where: { id: session.user.id },
    select: {
      credits: true,
      uploadedFiles: {
        select: {
          id: true,
          status: true,
          createdAt: true,
          _count: {
            select: {
              clips: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },
      clips: {
        select: {
          id: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  // Calculate analytics
  const totalUploads = userData.uploadedFiles.length;
  const totalClips = userData.clips.length;
  const processedFiles = userData.uploadedFiles.filter(f => f.status === "processed").length;
  const processingFiles = userData.uploadedFiles.filter(f => f.status === "processing").length;
  const queuedFiles = userData.uploadedFiles.filter(f => f.status === "queued").length;
  const failedFiles = userData.uploadedFiles.filter(f => f.status === "failed").length;

  const successRate = totalUploads > 0 ? Math.round((processedFiles / totalUploads) * 100) : 0;
  const avgClipsPerVideo = totalUploads > 0 ? Math.round((totalClips / totalUploads) * 10) / 10 : 0;

  // Monthly data
  const currentMonth = new Date();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  
  const monthlyUploads = userData.uploadedFiles.filter(file => {
    const fileDate = new Date(file.createdAt);
    return fileDate >= monthStart && fileDate <= monthEnd;
  }).length;

  const monthlyClips = userData.clips.filter(clip => {
    const clipDate = new Date(clip.createdAt);
    return clipDate >= monthStart && clipDate <= monthEnd;
  }).length;

  // Recent activity
  const recentActivity = [
    ...userData.uploadedFiles.slice(0, 5).map(file => ({
      type: 'upload' as const,
      date: file.createdAt,
      status: file.status,
      clipsCount: file._count.clips,
    })),
    ...userData.clips.slice(0, 5).map(clip => ({
      type: 'clip' as const,
      date: clip.createdAt,
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 10);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          Track your podcast clipping performance and usage statistics
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Videos</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUploads}</div>
            <p className="text-xs text-muted-foreground">
              {monthlyUploads} this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clips</CardTitle>
            <Scissors className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalClips}</div>
            <p className="text-xs text-muted-foreground">
              {monthlyClips} this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{successRate}%</div>
            <Progress value={successRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Clips/Video</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgClipsPerVideo}</div>
            <p className="text-xs text-muted-foreground">
              Clips per upload
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Processing Status */}
        <Card>
          <CardHeader>
            <CardTitle>Processing Status</CardTitle>
            <CardDescription>Current status of your uploaded videos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                <span className="text-sm">Processed</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{processedFiles}</span>
                <Badge variant="secondary">{totalUploads > 0 ? Math.round((processedFiles / totalUploads) * 100) : 0}%</Badge>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <span className="text-sm">Processing</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{processingFiles}</span>
                <Badge variant="secondary">{totalUploads > 0 ? Math.round((processingFiles / totalUploads) * 100) : 0}%</Badge>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                <span className="text-sm">Queued</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{queuedFiles}</span>
                <Badge variant="secondary">{totalUploads > 0 ? Math.round((queuedFiles / totalUploads) * 100) : 0}%</Badge>
              </div>
            </div>
            
            {failedFiles > 0 && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <span className="text-sm">Failed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{failedFiles}</span>
                  <Badge variant="destructive">{totalUploads > 0 ? Math.round((failedFiles / totalUploads) * 100) : 0}%</Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest uploads and generated clips</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No recent activity
                </p>
              ) : (
                recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      activity.type === 'upload' ? 'bg-blue-500' : 'bg-green-500'
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        {activity.type === 'upload' ? (
                          <>
                            Video uploaded
                            {'status' in activity && activity.status === 'processed' && activity.clipsCount > 0 && (
                              <span className="text-muted-foreground"> • {activity.clipsCount} clips generated</span>
                            )}
                          </>
                        ) : (
                          'Clip generated'
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(activity.date, { addSuffix: true })}
                      </p>
                    </div>
                    {'status' in activity && (
                      <Badge 
                        variant={activity.status === 'processed' ? 'default' : 
                                activity.status === 'processing' ? 'secondary' : 
                                activity.status === 'failed' ? 'destructive' : 'outline'}
                        className="text-xs"
                      >
                        {activity.status}
                      </Badge>
                    )}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Credits Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Credits Usage</CardTitle>
          <CardDescription>Monitor your credit consumption and usage patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm font-medium">Current Credits</p>
              <p className="text-3xl font-bold">{userData.credits}</p>
              <Progress value={(userData.credits / 100) * 100} className="h-2" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Videos This Month</p>
              <p className="text-3xl font-bold">{monthlyUploads}</p>
              <p className="text-xs text-muted-foreground">
                ~{monthlyUploads} credits used
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Clips Generated</p>
              <p className="text-3xl font-bold">{monthlyClips}</p>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
