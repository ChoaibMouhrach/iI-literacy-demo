'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPlatformStats, mockReviews } from '@/lib/mock-data';
import { Users, Building2, BookOpen, Star, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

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

export default function AdminDashboardPage() {
  const stats = getPlatformStats();
  const pendingReviews = mockReviews.filter(r => r.status === 'pending').length;

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      subtitle: `${stats.activeStudents} active`,
      icon: Users,
      href: '/admin/students',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      title: 'Companies',
      value: stats.totalCompanies,
      subtitle: 'Organizations enrolled',
      icon: Building2,
      href: '/admin/students',
      color: 'text-purple-500',
      bg: 'bg-purple-500/10'
    },
    {
      title: 'Content',
      value: stats.totalLessons,
      subtitle: `Lessons across ${stats.totalModules} modules`,
      icon: BookOpen,
      href: '/admin/content',
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    },
    {
      title: 'Average Rating',
      value: stats.averageRating,
      subtitle: `${pendingReviews} reviews pending`,
      icon: Star,
      href: '/admin/reviews',
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10',
      showStar: true
    },
    {
      title: 'Watch Time',
      value: `${stats.totalWatchTime}`,
      subtitle: 'Minutes of engagement',
      icon: Clock,
      href: '/admin/analytics',
      color: 'text-orange-500',
      bg: 'bg-orange-500/10'
    },
    {
      title: 'Completion Rate',
      value: `${stats.completionRate}%`,
      subtitle: 'Overall course completion',
      icon: TrendingUp,
      href: '/admin/analytics',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10'
    }
  ];

  const quickActions = [
    {
      title: 'Manage Content',
      description: 'Add or edit modules and lessons',
      icon: BookOpen,
      href: '/admin/content',
      color: 'text-primary'
    },
    {
      title: 'Manage Students',
      description: 'View and manage student accounts',
      icon: Users,
      href: '/admin/students',
      color: 'text-primary'
    },
    {
      title: 'Moderate Reviews',
      description: `${pendingReviews} pending reviews`,
      icon: Star,
      href: '/admin/reviews',
      color: 'text-primary',
      badge: pendingReviews > 0 ? pendingReviews : undefined
    },
    {
      title: 'View Analytics',
      description: 'Detailed engagement metrics',
      icon: TrendingUp,
      href: '/admin/analytics',
      color: 'text-primary'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your LMS platform</p>
        </div>

        {/* Stats Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {statCards.map((stat) => (
            <motion.div key={stat.title} variants={item}>
              <Link href={stat.href}>
                <Card className="hover:shadow-md transition-all hover:border-primary/50 cursor-pointer group">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg ${stat.bg}`}>
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold">{stat.value}</span>
                      {stat.showStar && (
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.subtitle}
                    </p>
                    <div className="mt-3 flex items-center text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      View details <ArrowRight className="h-3 w-3 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {quickActions.map((action) => (
                  <Link key={action.title} href={action.href}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative p-4 rounded-lg border hover:border-primary/50 hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      {action.badge && (
                        <span className="absolute top-3 right-3 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                          {action.badge}
                        </span>
                      )}
                      <action.icon className={`h-8 w-8 ${action.color} mb-2`} />
                      <h3 className="font-medium">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
