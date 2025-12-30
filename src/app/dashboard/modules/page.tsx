'use client';

import { useAuth } from '@/lib/auth-context';
import { StudentLayout } from '@/components/student-layout';
import { ModuleCard } from '@/components/module-card';
import { mockModules, getModuleProgress } from '@/lib/mock-data';

export default function ModulesPage() {
  const { user } = useAuth();
  
  if (!user) return null;

  const enabledModules = mockModules.filter(m => m.enabled);

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">All Modules</h1>
          <p className="text-muted-foreground mt-1">Browse all available course modules</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {enabledModules.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              progress={getModuleProgress(user.id, module.id)}
            />
          ))}
        </div>
      </div>
    </StudentLayout>
  );
}
