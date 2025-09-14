"use server";

import { db } from "@/prisma";

export async function createVideo(videoUrl: string) {
  const video = await db.video.create({
    data: { videoUrl },
  });
  return video;
}