'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { StudentLayout } from '@/components/student-layout';
import { VideoPlayer } from '@/components/video-player';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { 
  getLessonById, 
  getModuleById, 
  getLessonsByModule, 
  getLessonProgress,
  isLessonCompleted 
} from '@/lib/mock-data';
import { ArrowLeft, ArrowRight, FileText, Download, Star, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user } = useAuth();
  const router = useRouter();
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);
  
  if (!user) return null;

  const lesson = getLessonById(id);
  if (!lesson) {
    return (
      <StudentLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold">Lesson not found</h1>
          <Link href="/dashboard">
            <Button variant="link">Back to Dashboard</Button>
          </Link>
        </div>
      </StudentLayout>
    );
  }

  const module = getModuleById(lesson.moduleId);
  const moduleLessons = getLessonsByModule(lesson.moduleId);
  const currentIndex = moduleLessons.findIndex(l => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? moduleLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < moduleLessons.length - 1 ? moduleLessons[currentIndex + 1] : null;
  
  const progress = getLessonProgress(user.id, lesson.id);
  const wasCompleted = isLessonCompleted(user.id, lesson.id);

  const handleComplete = () => {
    setLessonCompleted(true);
    // Review dialog now shows when clicking Next, not on video completion
  };

  const handleSubmitReview = () => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    setReviewSubmitted(true);
    setShowReviewDialog(false);
    toast.success('Thank you for your feedback!');
    // Navigate after submitting review
    if (nextLesson) {
      router.push(`/dashboard/lesson/${nextLesson.id}`);
    } else {
      router.push(`/dashboard/module/${lesson.moduleId}`);
    }
  };

  const handleDownload = (docId: string, docTitle: string) => {
    setDownloading(docId);
    setTimeout(() => {
      setDownloading(null);
      const blob = new Blob([`Demo content for ${docTitle}`], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${docTitle}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }, 1000);
  };

  const handleNavigateNext = () => {
    // Show review dialog if lesson not previously completed and review not yet submitted
    if (!reviewSubmitted && !wasCompleted) {
      setShowReviewDialog(true);
      return;
    }
    if (nextLesson) {
      router.push(`/dashboard/lesson/${nextLesson.id}`);
    } else {
      router.push(`/dashboard/module/${lesson.moduleId}`);
    }
  };

  const progressPercent = progress?.videoPosition 
    ? Math.round((progress.videoPosition / lesson.videoDuration) * 100) 
    : 0;

  return (
    <StudentLayout>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto space-y-6 py-8 px-4 sm:px-6 lg:px-8"
      >
        {/* Back Button */}
        <Link href={`/dashboard/module/${lesson.moduleId}`}>
          <Button variant="ghost" size="sm" className="gap-2 hover:bg-muted -ml-2">
            <ArrowLeft className="h-4 w-4" />
            Back to {module?.title}
          </Button>
        </Link>

        {/* Lesson Header */}
        <div className="bg-background rounded-lg border p-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Badge variant="outline" className="font-normal">
              Lesson {currentIndex + 1} of {moduleLessons.length}
            </Badge>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {Math.floor(lesson.videoDuration / 60)} min
            </span>
            {(wasCompleted || lessonCompleted) && (
              <Badge className="gap-1 bg-green-500/10 text-green-600 border-green-500/20">
                <CheckCircle2 className="h-3 w-3" />
                Completed
              </Badge>
            )}
          </div>
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <p className="text-muted-foreground mt-2">{lesson.description}</p>
          
          {/* Progress bar */}
          {!wasCompleted && !lessonCompleted && progressPercent > 0 && (
            <div className="mt-4 space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span>{progressPercent}%</span>
              </div>
              <Progress value={progressPercent} className="h-1.5" />
            </div>
          )}
        </div>

        {/* Video Player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <VideoPlayer
            videoUrl={lesson.videoUrl}
            duration={lesson.videoDuration}
            initialPosition={progress?.videoPosition || 0}
            onComplete={handleComplete}
          />
        </motion.div>

        {/* Review Submitted Confirmation */}
        <AnimatePresence>
          {reviewSubmitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="bg-green-500/10 border-green-500/20">
                <CardContent className="py-4">
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="font-medium">Thank you for your feedback!</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Documents */}
        {lesson.documents.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {lesson.documents.map((doc) => (
                    <motion.div
                      key={doc.id}
                      whileHover={{ x: 4 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{doc.title}</p>
                          <p className="text-xs text-muted-foreground uppercase">{doc.type}</p>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="gap-2"
                        disabled={downloading === doc.id}
                        onClick={() => handleDownload(doc.id, doc.title)}
                      >
                        {downloading === doc.id ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          >
                            <Download className="h-4 w-4" />
                          </motion.div>
                        ) : (
                          <Download className="h-4 w-4" />
                        )}
                        {downloading === doc.id ? 'Downloading...' : 'Download'}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Lesson Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-background rounded-lg border p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              {prevLesson ? (
                <Link href={`/dashboard/lesson/${prevLesson.id}`}>
                  <Button variant="ghost" className="gap-2 h-auto py-3 px-4">
                    <ArrowLeft className="h-4 w-4" />
                    <div className="text-left">
                      <div className="text-xs text-muted-foreground">Previous</div>
                      <div className="font-medium">{prevLesson.title}</div>
                    </div>
                  </Button>
                </Link>
              ) : (
                <div />
              )}
            </div>
            
            <div className="flex-1 flex justify-end">
              <Button 
                onClick={handleNavigateNext}
                className="gap-2 h-auto py-3 px-4"
              >
                <div className="text-right">
                  <div className="text-xs opacity-80">{nextLesson ? 'Next' : 'Finish'}</div>
                  <div className="font-medium">{nextLesson ? nextLesson.title : 'Complete Module'}</div>
                </div>
                {nextLesson ? <ArrowRight className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Mandatory Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={(open) => {
        // Only allow closing if review is submitted
        if (!open && !reviewSubmitted) {
          toast.error('Please submit a review before continuing');
          return;
        }
        setShowReviewDialog(open);
      }}>
        <DialogContent className="sm:max-w-md" onPointerDownOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              Lesson Completed!
            </DialogTitle>
            <DialogDescription>
              Please rate this lesson to help us improve the course.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <p className="text-sm font-medium mb-3">How would you rate this lesson?</p>
              <div className="flex gap-1 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    onClick={() => setRating(star)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-1"
                  >
                    <Star
                      className={`h-10 w-10 transition-colors ${
                        star <= rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-muted-foreground/30 hover:text-muted-foreground/50'
                      }`}
                    />
                  </motion.button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Share your thoughts (optional)</p>
              <Textarea
                placeholder="What did you like? What could be improved?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>
            <Button 
              onClick={handleSubmitReview} 
              className="w-full"
              disabled={rating === 0}
            >
              Submit Review & Continue
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </StudentLayout>
  );
}