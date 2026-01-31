"use client";

import { useState } from "react";
import { Video } from "@/types/video";
import ImageKitPlayer from "./player/ImageKitPlayer";
import VideoJSPlayer from "./player/VideoJSPlayer";
import "@/styles/player.css";

interface VideoPlayerProps {
  video: Video;
}

export default function VideoPlayer({ video }: VideoPlayerProps) {
  const [playerType, setPlayerType] = useState<"imagekit" | "videojs">("imagekit");
  const urlEndpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!;

  return (
    <div className="video-player-container">
      <div className="player-toggle">
        <button
          className={playerType === "imagekit" ? "active" : ""}
          onClick={() => setPlayerType("imagekit")}
        >
          ImageKit Player
        </button>
        <button
          className={playerType === "videojs" ? "active" : ""}
          onClick={() => setPlayerType("videojs")}
        >
          Video.js Player
        </button>
      </div>

      <div className="video-player">
        {playerType === "imagekit" ? (
          <ImageKitPlayer video={video} urlEndpoint={urlEndpoint} />
        ) : (
          <VideoJSPlayer video={video} urlEndpoint={urlEndpoint} />
        )}
      </div>
    </div>
  );
}
