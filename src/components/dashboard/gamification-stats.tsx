import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, Star, Trophy } from 'lucide-react';

const stats = [
  {
    name: 'Points',
    value: '1,250',
    Icon: Star,
    color: 'text-yellow-500',
  },
  {
    name: 'Streak',
    value: '5 days',
    Icon: Flame,
    color: 'text-orange-500',
  },
  {
    name: 'Rank',
    value: '#12',
    Icon: Trophy,
    color: 'text-sky-500',
  },
];

export function GamificationStats() {
  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle>Your Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map(({ name, value, Icon, color }) => (
            <Card key={name} className="flex flex-row items-center p-4">
              <div
                className={`mr-4 rounded-lg bg-primary/10 p-3 ${color}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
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
