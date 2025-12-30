'use client';

import { useRef, useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, FastForward } from 'lucide-react';

interface VideoPlayerProps {
  videoUrl: string;
  duration: number;
  initialPosition?: number;
  onProgress?: (position: number) => void;
  onComplete?: () => void;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function VideoPlayer({ 
  duration, 
  initialPosition = 0, 
  onProgress, 
  onComplete 
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialPosition);
  const [isMuted, setIsMuted] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Simulate video playback
  useEffect(() => {
    if (isPlaying && currentTime < duration) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = Math.min(prev + playbackSpeed, duration);
          onProgress?.(newTime);
          
          if (newTime >= duration && !hasCompleted) {
            setHasCompleted(true);
            setIsPlaying(false);
            onComplete?.();
          }
          
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, duration, onProgress, onComplete, hasCompleted, currentTime, playbackSpeed]);

  const togglePlay = () => {
    if (currentTime >= duration) {
      // Restart if completed
      setCurrentTime(0);
      setHasCompleted(false);
    }
    setIsPlaying(!isPlaying);
  };

  const restart = () => {
    setCurrentTime(0);
    setHasCompleted(false);
    setIsPlaying(true);
  };

  const skipToEnd = () => {
    setCurrentTime(duration);
    setHasCompleted(true);
    setIsPlaying(false);
    onComplete?.();
  };

  const cycleSpeed = () => {
    setPlaybackSpeed(prev => {
      if (prev === 1) return 10;
      if (prev === 10) return 60;
      return 1;
    });
  };

  const progress = (currentTime / duration) * 100;

  return (
    <Card className="overflow-hidden">
      {/* Video Area (simulated) */}
      <div className="relative aspect-video bg-slate-900 flex items-center justify-center">
        <div className="text-center text-white">
          {hasCompleted ? (
            <div className="space-y-4">
              <div className="text-6xl">🎉</div>
              <p className="text-xl font-medium">Lesson Complete!</p>
              <Button onClick={restart} variant="secondary" className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Watch Again
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-6xl opacity-50">🎬</div>
              <p className="text-sm text-slate-400">Demo Video Player</p>
              <p className="text-xs text-slate-500">
                Click play to simulate video playback
              </p>
            </div>
          )}
        </div>

        {/* Play/Pause Overlay */}
        {!hasCompleted && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity"
          >
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
              {isPlaying ? (
                <Pause className="h-8 w-8 text-slate-900" />
              ) : (
                <Play className="h-8 w-8 text-slate-900 ml-1" />
              )}
            </div>
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="p-4 space-y-3">
        {/* Progress Bar */}
        <div className="space-y-1">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={togglePlay}>
              {isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5" />
              )}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setIsMuted(!isMuted)}>
              {isMuted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={cycleSpeed}
              className="text-xs font-mono"
            >
              {playbackSpeed}x
            </Button>
          </div>
          <div className="flex items-center gap-2">
            {!hasCompleted && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={skipToEnd}
                className="gap-1 text-xs"
              >
                <FastForward className="h-3 w-3" />
                Skip to End
              </Button>
            )}
            <Button variant="ghost" size="icon">
              <Maximize className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
