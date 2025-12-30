'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/auth-context';
import { StudentLayout } from '@/components/student-layout';
import { ModuleCard } from '@/components/module-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { mockModules, getModuleProgress, getOverallProgress, getStudentProgress, mockLessons } from '@/lib/mock-data';
import { BookOpen, CheckCircle2, Clock, Search, Trophy } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  if (!user) return null;

  const overallProgress = getOverallProgress(user.id);
  const enabledModules = mockModules.filter(m => m.enabled);
  const studentProgress = getStudentProgress(user.id);
  const completedLessons = studentProgress.filter(p => p.completed).length;
  const inProgressLessons = studentProgress.filter(p => !p.completed && p.videoPosition > 0).length;

  // Filter modules
  const filteredModules = enabledModules.filter(module => {
    const progress = getModuleProgress(user.id, module.id);
    const matchesSearch = module.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (filter === 'completed') return progress === 100;
    if (filter === 'active') return progress > 0 && progress < 100;
    return true;
  });

  // Stats cards data
  const stats = [
    { title: 'Total Modules', value: enabledModules.length, icon: BookOpen },
    { title: 'In Progress', value: inProgressLessons, icon: Clock },
    { title: 'Completed', value: completedLessons, icon: CheckCircle2 },
    { title: 'Points', value: completedLessons * 10, icon: Trophy },
  ];

  return (
    <StudentLayout>
      <div className="flex flex-col gap-8 py-8 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-semibold"
          >
            Welcome back, {user.name.split(' ')[0]}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground"
          >
            AI Literacy Course • {overallProgress}% complete
          </motion.p>
        </div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {stats.map(({ icon: Icon, ...stat }, index) => (
            <div key={index} className="bg-background rounded-md border p-3 sm:p-4">
              <div className="flex items-end justify-between text-muted-foreground mb-2">
                <span className="text-xs sm:text-sm block leading-tight">{stat.title}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-lg sm:text-xl font-semibold">{stat.value}</span>
                <Icon size={16} className="sm:hidden text-muted-foreground" />
                <Icon size={18} className="hidden sm:block text-muted-foreground" />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-background rounded-md border p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium">Overall Progress</span>
            <span className="text-primary font-semibold">{overallProgress}%</span>
          </div>
          <Progress value={overallProgress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2">
            {completedLessons} of {mockLessons.length} lessons completed
          </p>
        </motion.div>

        {/* Courses Section */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-2 mb-6">
            <div className="flex items-center gap-1 flex-wrap">
              {(['all', 'active', 'completed'] as const).map((status) => (
                <Button
                  key={status}
                  variant={filter === status ? 'outline' : 'ghost'}
                  size="sm"
                  onClick={() => setFilter(status)}
                  className="capitalize"
                >
                  {status === 'all' ? 'All Modules' : status}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto sm:flex-1 sm:max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search modules..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>

          {filteredModules.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No modules found matching your criteria.
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3"
            >
              {filteredModules.map((module, index) => (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <ModuleCard
                    module={module}
                    progress={getModuleProgress(user.id, module.id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </StudentLayout>
  );
}
