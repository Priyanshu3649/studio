
import { AppShell } from '@/components/app-shell';
import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BrainCircuit, Clock, BarChart3, TrendingUp, Award, Zap } from 'lucide-react';

const stats = [
    { title: "Avg. Focus Score", value: "82/100", icon: BrainCircuit, change: "+5%", changeType: "increase" },
    { title: "Total Study Time (Week)", value: "14.5 hours", icon: Clock, change: "+1.2 hours", changeType: "increase" },
    { title: "Challenges Completed", value: "3", icon: Award, change: "+1", changeType: "increase" },
    { title: "Distraction Alerts", value: "12", icon: Zap, change: "-3", changeType: "decrease" },
]

export default function ParentalDashboardPage() {
  return (
    <AppShell>
      <div className="flex flex-1 flex-col gap-6">
        <Header />
        <main className="grid flex-1 items-start gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Parental Dashboard</CardTitle>
                    <CardDescription>An overview of your student's progress and focus habits.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-6'>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {stats.map(stat => (
                            <Card key={stat.title}>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                    <p className={`text-xs ${stat.changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
                                        {stat.change} from last week
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle className='flex items-center gap-2'><BarChart3 /> Weekly Study Report</CardTitle>
                            <CardDescription>A visual breakdown of study sessions over the past week.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className='w-full h-80 bg-muted rounded-lg flex items-center justify-center'>
                                <p className='text-muted-foreground'>Chart Coming Soon</p>
                            </div>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className='flex items-center gap-2'><TrendingUp /> AI-Generated Suggestions</CardTitle>
                             <CardDescription>Personalized tips to help your student improve.</CardDescription>
                        </CardHeader>
                        <CardContent className='space-y-2 text-sm text-muted-foreground'>
                           <p><strong>Suggestion 1:</strong> Consider scheduling shorter, more frequent study sessions for subjects with lower focus scores.</p>
                           <p><strong>Suggestion 2:</strong> The "Deep Focus" achievement is close! A long weekend session could help unlock it.</p>
                           <p><strong>Suggestion 3:</strong> Exploring the "Kinesthetic" learning style in the AI Mentor could be beneficial for hands-on subjects.</p>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>
        </main>
      </div>
    </AppShell>
  );
}
