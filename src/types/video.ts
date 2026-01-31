export interface Video {
  id: string;
  title: string;
  description: string;
  filePath: string;
  fileName: string;
  thumbnailPath: string;
  duration?: number;
  createdAt: string;
  subtitles?: SubtitleTrack[];
  watermark?: WatermarkConfig;
}

export interface SubtitleTrack {
  label: string;
  language: string;
  filePath: string;
}

export interface WatermarkConfig {
  imagePath: string;
  position: "top_left" | "top_right" | "bottom_left" | "bottom_right" | "center";
  opacity?: number;
  width?: number;
}
