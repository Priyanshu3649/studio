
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
      <main className="grid flex-1 items-start gap-6 md:grid-cols-2">
        <Card className='h-full'>
          <CardHeader>
            <CardTitle>Immersive Focus Session</CardTitle>
            <CardDescription>
              Tell us what you want to learn, and we'll create a distraction-free, video-based study environment for you with real-time attention tracking.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FocusSessionForm />
          </CardContent>
        </Card>
        <VideoGenerator />
      </main>
    </div>
    </AppShell>
  );
}
