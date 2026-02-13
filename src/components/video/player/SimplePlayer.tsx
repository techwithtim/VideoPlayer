"use client";

import { Video, buildSrc } from "@imagekit/next";
import { Video as VideoType } from "@/types/video";
import { Transformation } from "@imagekit/next";

interface SimplePlayerProps {
  video: VideoType;
  urlEndpoint: string;
}

/**
 * Remove leading slash from path for overlay inputs
 * ImageKit overlay inputs expect relative paths without leading slashes
 */
function stripLeadingSlash(path: string): string {
  return path.startsWith("/") ? path.slice(1) : path;
}

/**
 * Simple video player using ImageKit's Next.js SDK
 * 
 * Features supported via ImageKit URL transformations:
 * - Quality optimization (q parameter)
 * - Format conversion (f parameter)
 * - Watermark overlay (l-image)
 * - Subtitle overlay (l-subtitles) - burned into video
 * - Auto-generated thumbnails (/ik-thumbnail.jpg)
 * 
 * @see https://imagekit.io/docs/integration/nextjs#video-component
 */
export default function SimplePlayer({ video, urlEndpoint }: SimplePlayerProps) {
  // Build transformation array
  const transformation: Transformation[] = [];

  // Add quality optimization
  // https://imagekit.io/docs/video-optimization#quality---q
  if (video.quality) {
    transformation.push({ quality: video.quality });
  }

  // Add format conversion
  // https://imagekit.io/docs/video-optimization#format---f
  if (video.format) {
    transformation.push({ format: video.format });
  }

  // Add watermark overlay
  // https://imagekit.io/docs/add-overlays-on-videos
  if (video.watermark) {
    transformation.push({
      overlay: {
        type: "image",
        input: stripLeadingSlash(video.watermark.imagePath),
        position: { focus: video.watermark.position || "bottom_right" },
        transformation: [{ width: video.watermark.width || 150 }],
      },
    });
  }

  // Add subtitle overlay (burned-in)
  // https://imagekit.io/docs/add-overlays-on-videos#add-subtitles-over-a-video
  if (video.subtitles && video.subtitles.length > 0) {
    transformation.push({
      overlay: {
        type: "subtitle",
        input: stripLeadingSlash(video.subtitles[0].filePath),
      },
    });
  }

  // Build poster URL using ImageKit's thumbnail generation
  // https://imagekit.io/docs/create-video-thumbnails
  const posterUrl = video.thumbnailPath
    ? buildSrc({
        urlEndpoint,
        src: video.thumbnailPath,
        transformation: [{ width: 1920, height: 1080 }],
      })
    : buildSrc({
        urlEndpoint,
        src: `${video.filePath}/ik-thumbnail.jpg`,
        transformation: [{ width: 1920, height: 1080 }],
      });

  return (
    <div className="simple-player">
      <Video
        urlEndpoint={urlEndpoint}
        src={video.filePath}
        transformation={transformation}
        poster={posterUrl}
        controls
        playsInline
        preload="metadata"
        style={{ width: "100%", aspectRatio: "16/9" }}
      />
    </div>
  );
}

