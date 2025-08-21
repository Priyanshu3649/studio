
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, Star, Trophy } from 'lucide-react';
import type { User } from 'firebase/auth';

const defaultStats = [
  {
    name: 'Points',
    value: '150',
    Icon: Star,
    color: 'text-yellow-500',
  },
  {
    name: 'Streak',
    value: '1 day',
    Icon: Flame,
    color: 'text-orange-500',
  },
  {
    name: 'Rank',
    value: '#152',
    Icon: Trophy,
    color: 'text-sky-500',
  },
];

const adminStats = [
    {
      name: 'Points',
      value: '12,250',
      Icon: Star,
      color: 'text-yellow-500',
    },
    {
      name: 'Streak',
      value: '25 days',
      Icon: Flame,
      color: 'text-orange-500',
    },
    {
      name: 'Rank',
      value: '#3',
      Icon: Trophy,
      color: 'text-sky-500',
    },
  ];

export function GamificationStats({ user }: { user: User | null }) {
  const isAdmin = user?.email === 'pandeypriyanshu53@gmail.com';
  const stats = isAdmin ? adminStats : defaultStats;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-4">
          {stats.map(({ name, value, Icon, color }) => (
            <Card key={name} className="flex flex-1 flex-row items-center p-4 min-w-[180px]">
              <div
                className={`mr-4 rounded-lg bg-primary/10 p-3 ${color}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{name}</p>
                <p className="text-2xl font-bold">{value}</p>
              </div>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
