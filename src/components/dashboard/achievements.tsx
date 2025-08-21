
'use client';

import type { FC } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Award, BookOpen, Clock, Star, Zap, Target } from 'lucide-react';
import type { User } from 'firebase/auth';

interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  Icon: FC<React.SVGProps<SVGSVGElement>>;
}

const defaultAchievements: Achievement[] = [
  {
    id: 'first-session',
    name: 'First Session',
    description: 'Complete your first focus session.',
    unlocked: true,
    Icon: Star,
  },
  {
    id: 'streak-3-days',
    name: '3-Day Streak',
    description: 'Maintain a study streak for 3 consecutive days.',
    unlocked: false,
    Icon: Zap,
  },
  {
    id: 'deep-focus',
    name: 'Deep Focus',
    description: 'Complete a 2-hour focus session.',
    unlocked: false,
    Icon: Target,
  },
  {
    id: 'master-learner',
    name: 'Master Learner',
    description: 'Complete 100 hours of focused study.',
    unlocked: false,
    Icon: Award,
  },
  {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Finish a study session after midnight.',
    unlocked: false,
    Icon: Clock,
  },
  {
    id: 'early-bird',
    name: 'Early Bird',
    description: 'Start a study session before 6 AM.',
    unlocked: false,
    Icon: BookOpen,
  },
];

const adminAchievements: Achievement[] = [
    {
      id: 'first-session',
      name: 'First Session',
      description: 'Complete your first focus session.',
      unlocked: true,
      Icon: Star,
    },
    {
      id: 'streak-3-days',
      name: '3-Day Streak',
      description: 'Maintain a study streak for 3 consecutive days.',
      unlocked: true,
      Icon: Zap,
    },
    {
      id: 'deep-focus',
      name: 'Deep Focus',
      description: 'Complete a 2-hour focus session.',
      unlocked: true,
      Icon: Target,
    },
    {
      id: 'master-learner',
      name: 'Master Learner',
      description: 'Complete 100 hours of focused study.',
      unlocked: false,
      Icon: Award,
    },
    {
      id: 'night-owl',
      name: 'Night Owl',
      description: 'Finish a study session after midnight.',
      unlocked: true,
      Icon: Clock,
    },
    {
      id: 'early-bird',
      name: 'Early Bird',
      description: 'Start a study session before 6 AM.',
      unlocked: true,
      Icon: BookOpen,
    },
  ];


export function Achievements({ user }: { user: User | null }) {
  const isAdmin = user?.email === 'pandeypriyanshu53@gmail.com';
  const achievementsList = isAdmin ? adminAchievements : defaultAchievements;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Achievements</CardTitle>
        <CardDescription>Unlock badges by hitting milestones.</CardDescription>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="grid grid-cols-4 gap-4 sm:grid-cols-5 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
            {achievementsList.map((achievement) => (
              <Tooltip key={achievement.id}>
                <TooltipTrigger asChild>
                  <div
                    className={`flex aspect-square cursor-pointer items-center justify-center rounded-lg border-2 p-2 transition-all ${
                      achievement.unlocked
                        ? 'border-accent bg-accent/20 text-accent-foreground'
                        : 'border-dashed border-muted-foreground/50 bg-muted/50 text-muted-foreground'
                    }`}
                  >
                    <achievement.Icon className="h-8 w-8" />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-semibold">{achievement.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
