"use client";

import { useContext, useRef, useCallback } from "react";
import { ImageKitContext } from "@imagekit/next";
import { Video } from "@/types/video";
import { useVideoPlayer } from "./player/useVideoPlayer";
import VideoElement from "./player/VideoElement";
import Controls from "./player/Controls";
import "@/styles/player.css";

interface VideoPlayerProps {
  video: Video;
}

export default function VideoPlayer({ video }: VideoPlayerProps) {
  const { urlEndpoint } = useContext(ImageKitContext);
  const containerRef = useRef<HTMLDivElement>(null);
  const player = useVideoPlayer(video, urlEndpoint || "");

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      containerRef.current.requestFullscreen();
    }
  }, []);

  return (
    <div className="video-player" ref={containerRef}>
      <div className="video-container">
        <VideoElement ref={player.videoRef} video={video} urlEndpoint={urlEndpoint || ""} />
        {player.loading && (
          <div className="loading-overlay">
            <div className="loading-spinner" />
          </div>
        )}
      </div>
      <Controls
        isPlaying={player.isPlaying}
        currentTime={player.currentTime}
        duration={player.duration}
        quality={player.quality}
        subtitle={player.subtitle}
        speed={player.speed}
        video={video}
        onTogglePlay={player.togglePlay}
        onSeek={player.seek}
        onQualityChange={player.setQuality}
        onSubtitleChange={player.setSubtitle}
        onSpeedChange={player.setSpeed}
        onFullscreen={toggleFullscreen}
      />
    </div>
  );
}
