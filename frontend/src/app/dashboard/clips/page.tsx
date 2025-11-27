"use server";

import { redirect } from "next/navigation";
import { GroupedClipDisplay } from "~/components/grouped-clip-display";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { Film, Video, Calendar } from "lucide-react";

export default async function ClipsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const userData = await db.user.findUniqueOrThrow({
    where: { id: session.user.id },
    select: {
      clips: {
        include: {
          uploadedFile: {
            select: {
              id: true,
              displayName: true,
              createdAt: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  const uniqueSourceFiles = new Set(userData.clips.map(c => c.uploadedFile?.id)).size;
  const recentClips = userData.clips.filter(
    c => c.createdAt > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  ).length;

  return (
    <div className="flex-1 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Clip Library</h2>
          <p className="text-muted-foreground mt-1">
            Manage and organize your generated clips
          </p>
        </div>
        <Badge variant="outline" className="h-8 px-4">
          {userData.clips.length} Total Clips
        </Badge>
      </div>

      <Separator />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Clips
            </CardTitle>
            <Film className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userData.clips.length}</div>
            <p className="text-xs text-muted-foreground">
              All generated clips
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Source Files
            </CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uniqueSourceFiles}</div>
            <p className="text-xs text-muted-foreground">
              Unique podcast files
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              This Week
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentClips}</div>
            <p className="text-xs text-muted-foreground">
              Generated recently
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Clips Content */}
      <Card>
        <CardHeader>
          <CardTitle>Your Clips</CardTitle>
          <CardDescription>
            Browse and preview all clips from your podcast uploads
          </CardDescription>
        </CardHeader>
        <CardContent>
          {userData.clips.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-3 mb-4">
                <Film className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-1">No clips yet</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Upload a podcast to start generating clips automatically
              </p>
            </div>
          ) : (
            <GroupedClipDisplay clips={userData.clips} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}