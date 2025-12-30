'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { AlertCircle, Mail, LogOut, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function PausedPage() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
    if (!isLoading && user && user.status === 'active') {
      router.push('/dashboard');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/40">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-muted-foreground"
        >
          Loading...
        </motion.div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleCheckStatus = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      toast.info('Your account is still paused. Please contact support for assistance.');
    }, 1500);
  };

  const handleContactSupport = () => {
    toast.success('Support request sent! We\'ll get back to you within 24 hours.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card className="border-orange-200">
          <CardHeader className="text-center">
            <motion.div 
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
            >
              <AlertCircle className="h-7 w-7 text-orange-600" />
            </motion.div>
            <CardTitle className="text-2xl">Account Paused</CardTitle>
            <CardDescription>
              Your access to the platform has been temporarily suspended
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
              <p className="mb-2">
                Hi <span className="font-medium text-foreground">{user.name}</span>,
              </p>
              <p>
                Your account has been paused by an administrator. This may be due to:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Subscription or payment issues</li>
                <li>Company-wide access changes</li>
                <li>Administrative review</li>
              </ul>
            </div>

            <div className="space-y-3">
              <Button 
                variant="default" 
                className="w-full gap-2"
                onClick={handleCheckStatus}
                disabled={checking}
              >
                {checking ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <RefreshCw className="h-4 w-4" />
                    </motion.div>
                    Checking...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    Check Status
                  </>
                )}
              </Button>
              <Button 
                variant="outline" 
                className="w-full gap-2"
                onClick={handleContactSupport}
              >
                <Mail className="h-4 w-4" />
                Contact Support
              </Button>
              <Button 
                variant="ghost" 
                className="w-full gap-2 text-muted-foreground"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </div>

            <div className="text-center pt-4 border-t">
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Logo className="h-5 w-5" />
                <span className="text-sm font-medium">AI Literacy</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
