
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { VideoGenerator } from '@/components/dashboard/video-generator';
import { Header } from '@/components/header';
import type { User } from 'firebase/auth';
import { FocusSessionForm } from '@/components/dashboard/focus-session-form';
import { Loader2 } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { GamificationStats } from '@/components/dashboard/gamification-stats';
import { Achievements } from '@/components/dashboard/achievements';
import { AiTools } from '@/components/dashboard/ai-tools';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/login');
      } else {
        setUser(currentUser);
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AppShell>
      <div className="flex flex-1 flex-col gap-6">
        <Header />
        <main className="grid flex-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="grid auto-rows-max items-start gap-6 md:col-span-2 lg:col-span-2">
            <GamificationStats user={user} />
            <Card>
              <CardHeader>
                <CardTitle>Immersive Focus Session</CardTitle>
                <CardDescription>
                  Tell us what you want to learn, and we&apos;ll create a
                  distraction-free, video-based study environment for you with
                  real-time attention tracking.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FocusSessionForm />
              </CardContent>
            </Card>
            <AiTools />
          </div>
          <div className="grid auto-rows-max items-start gap-6 lg:col-span-1">
            <Achievements user={user} />
            <VideoGenerator />
          </div>
        </main>
      </div>
    </AppShell>
  );
}
