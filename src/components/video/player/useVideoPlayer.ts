"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Hls from "hls.js";
import { Video } from "@/types/video";

export function useVideoPlayer(video: Video, urlEndpoint: string) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const wasPlayingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(true);
  const [quality, setQuality] = useState("auto");
  const [subtitle, setSubtitle] = useState<string | null>(null);
  const [speed, setSpeed] = useState(1);

  // Build video URL based on quality and subtitle
  const getVideoUrl = useCallback(() => {
    if (quality === "auto") {
      return `${urlEndpoint}${video.filePath}/ik-master.m3u8?tr=sr-240_360_480_720_1080`;
    }

    const transforms: string[] = [`h-${quality}`];
    
    if (subtitle && video.subtitles) {
      const sub = video.subtitles.find(s => s.language === subtitle);
      if (sub) {
        const subPath = sub.filePath.startsWith("/") ? sub.filePath.slice(1) : sub.filePath;
        transforms.push(`l-subtitles,i-${subPath.replace(/\//g, "@@")},l-end`);
      }
    }

    return `${urlEndpoint}${video.filePath}?tr=${transforms.join(",")}`;
  }, [quality, subtitle, video, urlEndpoint]);

  // Load video source
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const savedTime = el.currentTime || 0;
    wasPlayingRef.current = isPlaying;

    setLoading(true);
    el.pause();

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const url = getVideoUrl();
    console.log("[VideoPlayer] URL:", url);

    const restore = () => {
      if (savedTime > 0) el.currentTime = savedTime;
      if (wasPlayingRef.current) el.play().catch(() => {});
      setLoading(false);
    };

    if (quality === "auto" && Hls.isSupported()) {
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(el);
      hls.on(Hls.Events.MANIFEST_PARSED, restore);
    } else {
      el.src = url;
      el.load();
      el.addEventListener("canplay", restore, { once: true });
    }

    return () => {
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quality, subtitle, getVideoUrl]);

  // Sync playback speed
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = speed;
  }, [speed]);

  // Event listeners
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTimeUpdate = () => setCurrentTime(el.currentTime);
    const onDurationChange = () => setDuration(el.duration);
    const onWaiting = () => setLoading(true);
    const onPlaying = () => setLoading(false);

    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("timeupdate", onTimeUpdate);
    el.addEventListener("durationchange", onDurationChange);
    el.addEventListener("waiting", onWaiting);
    el.addEventListener("playing", onPlaying);

    return () => {
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("timeupdate", onTimeUpdate);
      el.removeEventListener("durationchange", onDurationChange);
      el.removeEventListener("waiting", onWaiting);
      el.removeEventListener("playing", onPlaying);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, []);

  const seek = useCallback((time: number) => {
    if (videoRef.current) videoRef.current.currentTime = time;
  }, []);

  return {
    videoRef,
    isPlaying,
    currentTime,
    duration,
    loading,
    quality,
    setQuality,
    subtitle,
    setSubtitle,
    speed,
    setSpeed,
    togglePlay,
    seek,
  };
}
