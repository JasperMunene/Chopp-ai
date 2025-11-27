"use server";

import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { getClipPlayUrl } from "./generation";

export async function downloadAllClips(clipIds: string[]) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    // Verify all clips belong to the user
    const clips = await db.clip.findMany({
      where: {
        id: { in: clipIds },
        userId: session.user.id,
      },
    });

    if (clips.length !== clipIds.length) {
      return { success: false, error: "Some clips not found or not accessible" };
    }

    // Get download URLs for all clips
    const downloadUrls = await Promise.all(
      clips.map(async (clip) => {
        const result = await getClipPlayUrl(clip.id);
        return {
          id: clip.id,
          url: result.succes ? result.url : null,
        };
      })
    );

    const validUrls = downloadUrls.filter(item => item.url !== null);

    return {
      success: true,
      downloads: validUrls,
    };
  } catch (error) {
    console.error("Error getting bulk download URLs:", error);
    return { success: false, error: "Failed to prepare downloads" };
  }
}

export async function deleteClip(clipId: string) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    // Verify clip belongs to user
    const clip = await db.clip.findFirst({
      where: {
        id: clipId,
        userId: session.user.id,
      },
    });

    if (!clip) {
      return { success: false, error: "Clip not found or not accessible" };
    }

    // Delete the clip
    await db.clip.delete({
      where: { id: clipId },
    });

    return { success: true };
  } catch (error) {
    console.error("Error deleting clip:", error);
    return { success: false, error: "Failed to delete clip" };
  }
}
