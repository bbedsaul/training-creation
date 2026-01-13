"use client";

import { useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize, SkipBack, SkipForward } from "lucide-react";

type VideoPreviewProps = {
  title: string;
  videoUrl?: string;
  description?: string;
  duration?: number;
  onComplete?: () => void;
};

export function VideoPreview({
  title,
  videoUrl,
  description,
  duration = 0,
  onComplete,
}: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [progress, setProgress] = useState(0);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, this would control the video element
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const newProgress = ((e.clientX - rect.left) / rect.width) * 100;
    setProgress(newProgress);
    setCurrentTime((newProgress / 100) * duration);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-h3 text-navy-900">{title}</h2>

      {/* Video Player */}
      <div className="relative aspect-video overflow-hidden rounded-lg bg-navy-900">
        {videoUrl ? (
          <video
            src={videoUrl}
            className="h-full w-full object-cover"
            onEnded={onComplete}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="text-center text-neutral-400">
              <Play className="mx-auto h-16 w-16 opacity-50" />
              <p className="mt-2 text-body">No video available</p>
            </div>
          </div>
        )}

        {/* Video Controls Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          {/* Progress Bar */}
          <div
            className="mb-3 h-1 cursor-pointer rounded-full bg-white/30"
            onClick={handleProgressClick}
          >
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
                className="rounded p-1.5 text-white/80 hover:bg-white/20 hover:text-white transition-colors"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                onClick={handlePlayPause}
                className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 ml-0.5" />
                )}
              </button>
              <button
                onClick={() => setCurrentTime(Math.min(duration, currentTime + 10))}
                className="rounded p-1.5 text-white/80 hover:bg-white/20 hover:text-white transition-colors"
              >
                <SkipForward className="h-4 w-4" />
              </button>
              <span className="ml-2 text-small text-white">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="rounded p-1.5 text-white/80 hover:bg-white/20 hover:text-white transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <button className="rounded p-1.5 text-white/80 hover:bg-white/20 hover:text-white transition-colors">
                <Maximize className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      {description && (
        <div className="rounded-lg bg-neutral-50 p-4">
          <h3 className="text-small font-semibold text-navy-900 mb-2">About this video</h3>
          <p className="text-body text-neutral-600 leading-relaxed">{description}</p>
        </div>
      )}
    </div>
  );
}
