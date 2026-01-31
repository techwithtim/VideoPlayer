"use client";

import { Video as IKVideo } from "@imagekit/next";
import { Video } from "@/types/video";

interface ImageKitPlayerProps {
  video: Video;
  urlEndpoint: string;
}

export default function ImageKitPlayer({ video, urlEndpoint }: ImageKitPlayerProps) {
  // Simple poster URL
  const posterUrl = `${urlEndpoint}${video.thumbnailPath || `${video.filePath}/ik-thumbnail.jpg`}?tr=w-1920,h-1080`;

  // Build transformation array with watermark (this works for direct playback)
  const transformation: Array<Record<string, unknown>> = [];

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
