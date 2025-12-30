'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { mockReviews, getLessonById } from '@/lib/mock-data';
import { Review } from '@/lib/types';
import { Star, Check, Flag, Eye, MessageSquare, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';

export default function ReviewModerationPage() {
  const [reviews, setReviews] = useState(mockReviews);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const pendingReviews = reviews.filter(r => r.status === 'pending');
  const approvedReviews = reviews.filter(r => r.status === 'approved');
  const flaggedReviews = reviews.filter(r => r.status === 'flagged');

  const updateReviewStatus = (reviewId: string, status: Review['status']) => {
    setReviews(reviews.map(r => 
      r.id === reviewId ? { ...r, status } : r
    ));
    toast.success(`Review ${status}`);
  };

  const toggleLandingDisplay = (reviewId: string) => {
    const review = reviews.find(r => r.id === reviewId);
    setReviews(reviews.map(r => 
      r.id === reviewId ? { ...r, showOnLanding: !r.showOnLanding } : r
    ));
    toast.success(review?.showOnLanding ? 'Removed from landing page' : 'Added to landing page');
  };

  const deleteReview = (reviewId: string) => {
    setReviews(reviews.filter(r => r.id !== reviewId));
    setDeleteConfirm(null);
    toast.success('Review deleted');
  };

  const ReviewCard = ({ review }: { review: Review }) => {
    const lesson = getLessonById(review.lessonId);
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: -100 }}
      >
        <Card className="overflow-hidden">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-muted-foreground/20'
                        }`}
                      />
                    ))}
                  </div>
                  <Badge variant={
                    review.status === 'approved' ? 'default' :
                    review.status === 'flagged' ? 'destructive' : 'secondary'
                  }>
                    {review.status}
                  </Badge>
                  {review.showOnLanding && (
                    <Badge variant="outline" className="gap-1">
                      <Eye className="h-3 w-3" />
                      Landing
                    </Badge>
                  )}
                </div>
                
                <div>
                  <p className="font-medium">{review.studentName}</p>
                  <p className="text-sm text-muted-foreground">
                    on &quot;{lesson?.title}&quot; • {review.createdAt.toLocaleDateString()}
                  </p>
                </div>

                {review.comment && (
                  <p className="text-sm bg-muted/50 p-3 rounded-lg italic">
                    &quot;{review.comment}&quot;
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                {review.status === 'pending' && (
                  <>
                    <Button
                      size="sm"
                      className="gap-1"
                      onClick={() => updateReviewStatus(review.id, 'approved')}
                    >
                      <Check className="h-3 w-3" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      className="gap-1"
                      onClick={() => updateReviewStatus(review.id, 'flagged')}
                    >
                      <Flag className="h-3 w-3" />
                      Flag
                    </Button>
                  </>
                )}
                {review.status === 'approved' && (
                  <>
                    <div className="flex items-center gap-2">
                      <Switch
                        id={`landing-${review.id}`}
                        checked={review.showOnLanding}
                        onCheckedChange={() => toggleLandingDisplay(review.id)}
                      />
                      <Label htmlFor={`landing-${review.id}`} className="text-xs">
                        Landing
                      </Label>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1 text-destructive"
                      onClick={() => updateReviewStatus(review.id, 'flagged')}
                    >
                      <Flag className="h-3 w-3" />
                      Flag
                    </Button>
                  </>
                )}
                {review.status === 'flagged' && (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1"
                      onClick={() => updateReviewStatus(review.id, 'approved')}
                    >
                      <Check className="h-3 w-3" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-1 text-destructive"
                      onClick={() => setDeleteConfirm(review.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Review Moderation</h1>
          <p className="text-muted-foreground mt-1">Manage and moderate student reviews</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-orange-500" />
                Pending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingReviews.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                Approved
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvedReviews.length}</div>
              <p className="text-xs text-muted-foreground">
                {approvedReviews.filter(r => r.showOnLanding).length} on landing
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Flag className="h-4 w-4 text-destructive" />
                Flagged
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{flaggedReviews.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Reviews Tabs */}
        <Tabs defaultValue="pending">
          <TabsList>
            <TabsTrigger value="pending" className="gap-2">
              Pending
              {pendingReviews.length > 0 && (
                <Badge variant="secondary" className="h-5 w-5 p-0 justify-center">
                  {pendingReviews.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="approved">
              Approved ({approvedReviews.length})
            </TabsTrigger>
            <TabsTrigger value="flagged">
              Flagged ({flaggedReviews.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4 mt-4">
            <AnimatePresence>
              {pendingReviews.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    No pending reviews
                  </CardContent>
                </Card>
              ) : (
                pendingReviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))
              )}
            </AnimatePresence>
          </TabsContent>

          <TabsContent value="approved" className="space-y-4 mt-4">
            <AnimatePresence>
              {approvedReviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </AnimatePresence>
          </TabsContent>

          <TabsContent value="flagged" className="space-y-4 mt-4">
            <AnimatePresence>
              {flaggedReviews.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    <Flag className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    No flagged reviews
                  </CardContent>
                </Card>
              ) : (
                flaggedReviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))
              )}
            </AnimatePresence>
          </TabsContent>
        </Tabs>

        {/* Delete Confirmation */}
        <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Review</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this review? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                onClick={() => deleteConfirm && deleteReview(deleteConfirm)}
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
