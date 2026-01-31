"use client";

import { Video as IKVideo } from "@imagekit/next";
import { Video } from "@/types/video";

interface ImageKitPlayerProps {
  video: Video;
  urlEndpoint: string;
}

export default function ImageKitPlayer({ video, urlEndpoint }: ImageKitPlayerProps) {
  const posterUrl = `${urlEndpoint}${video.thumbnailPath || `${video.filePath}/ik-thumbnail.jpg`}?tr=w-1920,h-1080`;

  // Build transformation array with watermark and subtitles
  const transformation: Array<Record<string, unknown>> = [];

  // Add watermark overlay if present
  if (video.watermark) {
    transformation.push({
      overlay: {
        type: "image",
        input: video.watermark.imagePath,
        position: { focus: video.watermark.position || "bottom_right" },
        transformation: [{ width: video.watermark.width || 150 }],
      },
    });
  }

  // Add first subtitle track as burned-in subtitles (ImageKit overlay)
  if (video.subtitles && video.subtitles.length > 0) {
    transformation.push({
      overlay: {
        type: "subtitle",
        input: video.subtitles[0].filePath,
      },
    });
  }

  return (
    <div>
      <h3>ImageKit Basic Player</h3>
      <IKVideo
        urlEndpoint={urlEndpoint}
        src={video.filePath}
        controls
        transformation={transformation}
        poster={posterUrl}
        playsInline
        style={{ width: "100%", aspectRatio: "16/9" }}
      />
    </div>
  );
}
