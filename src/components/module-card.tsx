'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Module } from '@/lib/types';
import { getLessonsByModule } from '@/lib/mock-data';
import { BookOpen, Clock } from 'lucide-react';

interface ModuleCardProps {
  module: Module;
  progress: number;
}

function formatDuration(lessons: { videoDuration: number }[]): string {
  const totalSeconds = lessons.reduce((acc, l) => acc + l.videoDuration, 0);
  const mins = Math.floor(totalSeconds / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  return `${hrs}h ${remainingMins}m`;
}

export function ModuleCard({ module, progress }: ModuleCardProps) {
  const router = useRouter();
  const lessons = getLessonsByModule(module.id);

  const handleClick = () => {
    router.push(`/dashboard/module/${module.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="border rounded-md overflow-hidden bg-background hover:bg-muted/50 cursor-pointer transition select-none"
    >
      {/* Thumbnail */}
      <div className="aspect-video relative bg-gradient-to-br from-primary/20 to-primary/5">
        {module.thumbnailUrl ? (
          <Image
            src={module.thumbnailUrl}
            alt={module.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="h-12 w-12 text-primary/40" />
          </div>
        )}
        {progress === 100 && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-green-500 text-white text-xs">Completed</Badge>
          </div>
        )}
      </div>
      
      <div className="p-3 sm:p-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="text-xs px-2 py-0.5">
            Module {module.order}
          </Badge>
          <Badge variant="secondary" className="text-xs px-2 py-0.5">
            {lessons.length} lessons
          </Badge>
        </div>
        
        <h3
          className="font-medium text-sm sm:text-base leading-tight overflow-hidden"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {module.title}
        </h3>

        <div className="my-3 sm:my-4">
          <div className="flex items-center justify-between text-xs">
            <span>Progress</span>
            <span className="text-primary font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="mt-1 h-2" />
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock size={14} />
          <span>{formatDuration(lessons)}</span>
        </div>
      </div>
    </div>
  );
}
