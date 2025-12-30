'use client';

import { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/auth-context';
import { StudentLayout } from '@/components/student-layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { getModuleById, getLessonsByModule, getModuleProgress, isLessonCompleted, getLessonProgress } from '@/lib/mock-data';
import { ArrowLeft, PlayCircle, CheckCircle2, Clock, FileText, ChevronRight } from 'lucide-react';

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  return `${hrs}h ${remainingMins}m`;
}

export default function ModuleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user } = useAuth();
  const router = useRouter();
  
  if (!user) return null;

  const module = getModuleById(id);
  const lessons = getLessonsByModule(id);
  const progress = getModuleProgress(user.id, id);

  if (!module) {
    return (
      <StudentLayout>
        <div className="flex flex-col gap-8 py-8 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold">Module not found</h1>
            <Link href="/dashboard">
              <Button variant="link">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </StudentLayout>
    );
  }

  const nextLesson = lessons.find(lesson => {
    const lessonProgress = getLessonProgress(user.id, lesson.id);
    return !lessonProgress?.completed;
  });

  return (
    <StudentLayout>
      <div className="flex flex-col gap-6 py-8 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="gap-2 -ml-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </motion.div>

        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Column - Image with Overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="sticky top-24">
              <div className="relative rounded-lg overflow-hidden aspect-[4/3] lg:aspect-[3/4]">
                <Image
                  src={module.thumbnailUrl || 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop'}
                  alt={module.title}
                  fill
                  className="object-cover"
                  priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <Badge variant="secondary" className="w-fit mb-3 bg-white/20 text-white border-white/30">
                    Module {module.order}
                  </Badge>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">{module.title}</h1>
                  <p className="text-white/80 text-sm mb-4 line-clamp-2">{module.description}</p>
                  
                  <div className="flex items-center gap-4 text-white/70 text-sm mb-4">
                    <span>{lessons.length} lessons</span>
                    <span>•</span>
                    <span>{formatDuration(lessons.reduce((acc, l) => acc + l.videoDuration, 0))}</span>
                  </div>

                  {/* Progress Section */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/80 text-sm">Your Progress</span>
                      <span className="text-white font-bold text-lg">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2 bg-white/20" />
                    
                    {nextLesson && (
                      <Button
                        onClick={() => router.push(`/dashboard/lesson/${nextLesson.id}`)}
                        className="w-full mt-4 gap-2"
                        size="lg"
                      >
                        <PlayCircle className="h-5 w-5" />
                        {progress === 0 ? 'Start Learning' : 'Continue Learning'}
                      </Button>
                    )}
                    {progress === 100 && (
                      <div className="flex items-center justify-center gap-2 mt-4 text-green-400">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="font-medium">Module Completed!</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Lessons List */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-lg font-semibold mb-4">Lessons</h2>
            {lessons.map((lesson, index) => {
              const completed = isLessonCompleted(user.id, lesson.id);
              const lessonProgress = getLessonProgress(user.id, lesson.id);
              const hasStarted = lessonProgress && lessonProgress.videoPosition > 0;
              
              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="border rounded-lg bg-background overflow-hidden"
                >
                  <div
                    onClick={() => router.push(`/dashboard/lesson/${lesson.id}`)}
                    className="hover:bg-muted/50 cursor-pointer transition p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                        completed 
                          ? 'bg-green-100 text-green-600' 
                          : hasStarted 
                            ? 'bg-primary/10 text-primary'
                            : 'bg-muted text-muted-foreground'
                      }`}>
                        {completed ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <PlayCircle className="h-5 w-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {index + 1}.
                          </span>
                          <h3 className="font-medium truncate">{lesson.title}</h3>
                          {completed && (
                            <Badge variant="secondary" className="text-xs shrink-0">
                              Completed
                            </Badge>
                          )}
                          {!completed && hasStarted && (
                            <Badge variant="outline" className="text-xs shrink-0">
                              In Progress
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate mt-0.5">
                          {lesson.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground shrink-0">
                        {lesson.documents.length > 0 && (
                          <div className="flex items-center gap-1 hidden sm:flex">
                            <FileText className="h-4 w-4" />
                            <span>{lesson.documents.length}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{formatDuration(lesson.videoDuration)}</span>
                        </div>
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>
                    {hasStarted && !completed && (
                      <div className="mt-3 ml-14">
                        <Progress 
                          value={(lessonProgress.videoPosition / lesson.videoDuration) * 100} 
                          className="h-1" 
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}