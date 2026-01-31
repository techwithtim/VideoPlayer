"use client";

import { Video } from "@/types/video";

interface ControlsProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  quality: string;
  subtitle: string | null;
  speed: number;
  video: Video;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onQualityChange: (q: string) => void;
  onSubtitleChange: (s: string | null) => void;
  onSpeedChange: (s: number) => void;
  onFullscreen: () => void;
}

const formatTime = (t: number) => {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

export default function Controls({
  isPlaying,
  currentTime,
  duration,
  quality,
  subtitle,
  speed,
  video,
  onTogglePlay,
  onSeek,
  onQualityChange,
  onSubtitleChange,
  onSpeedChange,
  onFullscreen,
}: ControlsProps) {
  return (
    <div className="controls">
      <input
        type="range"
        min={0}
        max={duration || 100}
        value={currentTime}
        onChange={(e) => onSeek(parseFloat(e.target.value))}
        className="controls-progress"
      />

      <div className="controls-row">
        <div className="controls-left">
          <button onClick={onTogglePlay} className="control-button">
            {isPlaying ? "⏸" : "▶"}
          </button>
          <span className="time-display">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="controls-right">
          <select
            value={speed}
            onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
            className="control-select"
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>

          <select
            value={quality}
            onChange={(e) => onQualityChange(e.target.value)}
            className="control-select"
          >
            <option value="auto">Auto</option>
            <option value="240">240p</option>
            <option value="360">360p</option>
            <option value="480">480p</option>
            <option value="720">720p</option>
            <option value="1080">1080p</option>
          </select>

          {video.subtitles && video.subtitles.length > 0 && (
            <select
              value={subtitle || "off"}
              onChange={(e) => onSubtitleChange(e.target.value === "off" ? null : e.target.value)}
              className="control-select"
              disabled={quality === "auto"}
              title={quality === "auto" ? "Select quality to enable subtitles" : ""}
            >
              <option value="off">CC Off</option>
              {video.subtitles.map((sub) => (
                <option key={sub.language} value={sub.language}>
                  {sub.label}
                </option>
              ))}
            </select>
          )}

          <button onClick={onFullscreen} className="control-button">
            ⛶
          </button>
        </div>
      </div>
    </div>
  );
}
