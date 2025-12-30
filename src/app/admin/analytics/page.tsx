'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  getPlatformStats, 
  mockUsers, 
  mockModules, 
  mockReviews,
  getModuleProgress 
} from '@/lib/mock-data';
import { Users, Star, Clock, TrendingUp, BookOpen, Building2, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function AnalyticsPage() {
  const stats = getPlatformStats();
  const students = mockUsers.filter(u => u.role === 'student');
  const approvedReviews = mockReviews.filter(r => r.status === 'approved');

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: approvedReviews.filter(r => r.rating === rating).length,
    percentage: approvedReviews.length > 0 
      ? Math.round((approvedReviews.filter(r => r.rating === rating).length / approvedReviews.length) * 100)
      : 0
  }));

  const moduleStats = mockModules.map(module => {
    const completions = students.map(s => getModuleProgress(s.id, module.id));
    const avgCompletion = completions.length > 0
      ? Math.round(completions.reduce((a, b) => a + b, 0) / completions.length)
      : 0;
    const fullyCompleted = completions.filter(c => c === 100).length;
    return { ...module, avgCompletion, fullyCompleted, totalStudents: students.length };
  });

  const activeThisWeek = students.filter(s => {
    const lastLogin = s.lastLoginAt;
    if (!lastLogin) return false;
    const daysSince = Math.floor((Date.now() - lastLogin.getTime()) / (1000 * 60 * 60 * 24));
    return daysSince <= 7;
  }).length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Detailed engagement metrics and insights</p>
        </div>

        {/* Overview Stats */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div variants={item}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Users className="h-4 w-4 text-blue-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalStudents}</div>
                <p className="text-xs text-muted-foreground">
                  {stats.activeStudents} active ({Math.round((stats.activeStudents / stats.totalStudents) * 100)}%)
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Companies</CardTitle>
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Building2 className="h-4 w-4 text-purple-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalCompanies}</div>
                <p className="text-xs text-muted-foreground">Organizations enrolled</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Watch Time</CardTitle>
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <Clock className="h-4 w-4 text-orange-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalWatchTime} min</div>
                <p className="text-xs text-muted-foreground">
                  ~{Math.round(stats.totalWatchTime / stats.totalStudents)} min per student
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                <div className="p-2 rounded-lg bg-green-500/10">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.completionRate}%</div>
                <p className="text-xs text-muted-foreground">Overall course completion</p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Module Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Module Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {moduleStats.map((module, index) => (
                  <motion.div 
                    key={module.id} 
                    className="space-y-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{module.title}</span>
                      <span className="text-muted-foreground">
                        {module.fullyCompleted}/{module.totalStudents} completed
                      </span>
                    </div>
                    <div className="relative">
                      <Progress value={module.avgCompletion} className="h-3" />
                      <span className="absolute right-0 -top-5 text-xs text-muted-foreground">
                        {module.avgCompletion}%
                      </span>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Rating Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Rating Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 mb-6 p-4 bg-muted/50 rounded-lg">
                  <span className="text-4xl font-bold">{stats.averageRating}</span>
                  <div>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-5 w-5 ${
                            star <= Math.round(stats.averageRating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-muted-foreground/20'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {approvedReviews.length} reviews
                    </span>
                  </div>
                </div>

                {ratingDistribution.map(({ rating, count, percentage }, index) => (
                  <motion.div 
                    key={rating} 
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <div className="flex items-center gap-1 w-12">
                      <span className="text-sm font-medium">{rating}</span>
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    </div>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-yellow-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-8 text-right">
                      {count}
                    </span>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Student Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Student Activity Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <motion.div 
                  className="text-center p-6 rounded-lg bg-green-500/10 border border-green-500/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-4xl font-bold text-green-600">{stats.activeStudents}</div>
                  <p className="text-sm text-green-700 mt-1">Active Students</p>
                </motion.div>
                <motion.div 
                  className="text-center p-6 rounded-lg bg-blue-500/10 border border-blue-500/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-4xl font-bold text-blue-600">{activeThisWeek}</div>
                  <p className="text-sm text-blue-700 mt-1">Active This Week</p>
                </motion.div>
                <motion.div 
                  className="text-center p-6 rounded-lg bg-orange-500/10 border border-orange-500/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-4xl font-bold text-orange-600">
                    {stats.totalStudents - stats.activeStudents}
                  </div>
                  <p className="text-sm text-orange-700 mt-1">Paused Accounts</p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
