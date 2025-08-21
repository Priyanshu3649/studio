
'use client';
import { AppShell } from '@/components/app-shell';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { GamificationStats } from '@/components/dashboard/gamification-stats';
import { VideoGenerator } from '@/components/dashboard/video-generator';
import { AiTools } from '@/components/dashboard/ai-tools';
import { Achievements } from '@/components/dashboard/achievements';
import { Header } from '@/components/header';
import type { User } from 'firebase/auth';
import { FocusSessionForm } from '@/components/dashboard/focus-session-form';

export default function DashboardPage({ user }: { user: User | null }) {
  return (
    <AppShell>
    <div className="flex flex-1 flex-col gap-6">
      <Header />
      <main className="grid flex-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="grid auto-rows-max items-start gap-6 lg:col-span-2">
          <GamificationStats user={user} />
          <Card>
            <CardHeader>
              <CardTitle>Start an Immersive Focus Session</CardTitle>
              <CardDescription>
                Tell us what you want to learn, and we'll create a distraction-free, video-based study environment for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FocusSessionForm />
            </CardContent>
          </Card>
          <AiTools />
        </div>
        <div className="grid auto-rows-max items-start gap-6">
          <VideoGenerator />
          <Achievements user={user} />
        </div>
      </main>
    </div>
    </AppShell>
  );
}
