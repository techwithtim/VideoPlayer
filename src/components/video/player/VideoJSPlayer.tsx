"use client";

import { useRef, useMemo } from "react";
import { Video } from "@/types/video";
import VideoJS from "./VideoJS";

interface VideoJSPlayerProps {
  video: Video;
  urlEndpoint: string;
}

export default function VideoJSPlayer({ video, urlEndpoint }: VideoJSPlayerProps) {
  const playerRef = useRef<unknown>(null);

  // HLS URL for adaptive streaming
  const hlsUrl = `${urlEndpoint}${video.filePath}/ik-master.m3u8?tr=sr-240_360_480_720_1080`;

  const posterUrl = `${urlEndpoint}${video.thumbnailPath || `${video.filePath}/ik-thumbnail.jpg`}?tr=w-1920,h-1080`;

  // Build tracks array for subtitles
  const tracks = video.subtitles?.map((sub, index) => ({
    kind: "captions" as const,
    src: `${urlEndpoint}${sub.filePath}`,
    srclang: sub.language,
    label: sub.label,
    default: index === 0,
  })) || [];

  const videoJsOptions = useMemo(() => ({
    controls: true,
    responsive: true,
    fluid: true,
    autoplay: false,
    playbackRates: [0.5, 1, 1.5, 2],
    sources: [
      {
        src: hlsUrl,
        type: "application/x-mpegURL",
      },
    ],
    poster: posterUrl,
    tracks: tracks,
  }), [hlsUrl, posterUrl, tracks]);

  const handlePlayerReady = (player: unknown) => {
    playerRef.current = player;
  };

  console.log("VideoJS HLS URL:", hlsUrl);
  console.log("Subtitle tracks:", tracks);

  return (
    <div>
      <h3>Video.js Player with Adaptive Streaming</h3>
      <VideoJS options={videoJsOptions} onReady={handlePlayerReady} />
    </div>
  );
}
