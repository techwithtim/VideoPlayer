"use client";

import { useEffect, useRef, useState } from "react";
import videojs from "video.js";
import Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css";
import "videojs-contrib-quality-levels";

interface QualityLevel {
  height: number;
  width: number;
  bitrate: number;
  enabled: boolean;
}

interface QualityLevelList {
  length: number;
  selectedIndex: number;
  [index: number]: QualityLevel;
  on: (event: string, callback: () => void) => void;
}

interface VideoJSProps {
  options: Record<string, unknown>;
  onReady?: (player: Player) => void;
}

export default function VideoJS({ options, onReady }: VideoJSProps) {
  const playerRef = useRef<Player | null>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const [qualities, setQualities] = useState<number[]>([]);
  const [selectedQuality, setSelectedQuality] = useState<number | "auto">("auto");
  const qualityLevelsRef = useRef<QualityLevelList | null>(null);

  useEffect(() => {
    if (!videoRef.current) return;

    if (!playerRef.current) {
      const videoElement = document.createElement("video-js");
      videoElement.classList.add("vjs-big-play-centered", "video-js");
      videoRef.current.appendChild(videoElement);

      const player = videojs(videoElement, options, () => {
        console.log("Video.js player is ready");
        onReady?.(player);
      });

      player.on("error", () => {
        const error = player.error();
        console.error("Video.js error:", error);
      });

      // Setup quality levels
      player.ready(() => {
        // @ts-expect-error - plugin method
        const qualityLevels: QualityLevelList = player.qualityLevels?.();
        if (qualityLevels) {
          qualityLevelsRef.current = qualityLevels;

          const updateQualities = () => {
            const heights: number[] = [];
            for (let i = 0; i < qualityLevels.length; i++) {
              heights.push(qualityLevels[i].height);
            }
            const uniqueHeights = [...new Set(heights)].sort((a, b) => b - a);
            setQualities(uniqueHeights);
            console.log("Available qualities:", uniqueHeights);
          };

          qualityLevels.on("addqualitylevel", updateQualities);
          
          // Also check on change
          qualityLevels.on("change", () => {
            console.log("Quality changed to index:", qualityLevels.selectedIndex);
          });
        }
      });

      playerRef.current = player;
    }

    return () => {
      if (playerRef.current && !playerRef.current.isDisposed()) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleQualityChange = (quality: number | "auto") => {
    const player = playerRef.current;
    const levels = qualityLevelsRef.current;
    if (!player || !levels) return;

    // Save current time and playing state
    const currentTime = player.currentTime() || 0;
    const wasPlaying = !player.paused();

    console.log(`Switching to quality: ${quality}, current time: ${currentTime}`);

    // Update quality levels
    for (let i = 0; i < levels.length; i++) {
      if (quality === "auto") {
        levels[i].enabled = true;
      } else {
        levels[i].enabled = levels[i].height === quality;
      }
      console.log(`Level ${i} (${levels[i].height}p): enabled=${levels[i].enabled}`);
    }

    setSelectedQuality(quality);

    // Force the player to seek to trigger quality switch
    setTimeout(() => {
      if (player && !player.isDisposed()) {
        player.currentTime(currentTime);
        if (wasPlaying) {
          player.play();
        }
      }
    }, 100);
  };

  return (
    <div className="videojs-container">
      <div data-vjs-player>
        <div ref={videoRef} />
      </div>
      
      {qualities.length > 0 && (
        <div className="quality-selector">
          <label>
            Quality:
            <select
              value={selectedQuality}
              onChange={(e) => handleQualityChange(e.target.value === "auto" ? "auto" : parseInt(e.target.value))}
            >
              <option value="auto">Auto</option>
              {qualities.map((q) => (
                <option key={q} value={q}>
                  {q}p
                </option>
              ))}
            </select>
          </label>
          <span className="quality-info">
            {selectedQuality === "auto" ? "Adaptive" : `Fixed ${selectedQuality}p`}
          </span>
        </div>
      )}
    </div>
  );
}
