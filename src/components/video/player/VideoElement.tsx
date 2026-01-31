"use client";

import { forwardRef } from "react";
import { buildSrc } from "@imagekit/next";
import { Video } from "@/types/video";

interface VideoElementProps {
  video: Video;
  urlEndpoint: string;
}

const VideoElement = forwardRef<HTMLVideoElement, VideoElementProps>(
  ({ video, urlEndpoint }, ref) => {
    const posterUrl = buildSrc({
      urlEndpoint,
      src: video.thumbnailPath || `${video.filePath}/ik-thumbnail.jpg`,
      transformation: [{ width: 1280, height: 720 }],
    });

    return (
      <video
        ref={ref}
        className="video-element"
        poster={posterUrl}
        playsInline
      />
    );
  }
);

VideoElement.displayName = "VideoElement";

export default VideoElement;
