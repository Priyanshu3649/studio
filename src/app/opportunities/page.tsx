
'use client';

import { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Briefcase, FileText, Bookmark } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';


const recommendedOpportunities = [
    { title: "Software Engineering Intern", company: "TechCorp", type: "Internship", match: "92%", skills: ["Python", "React"] },
    { title: "Data Science Scholarship", company: "AI University", type: "Scholarship", match: "88%", skills: ["Machine Learning", "Statistics"] },
    { title: "UX Design Challenge", company: "DesignHub", type: "Competition", match: "81%", skills: ["Figma", "User Research"] },
]

const trackedApplications = [
    { title: "Frontend Developer Intern", company: "Webify", status: "Applied" },
    { title: "National Merit Scholarship", company: "Govt. Education Board", status: "Under Review" },
    { title: "Backend Developer Intern", company: "Data Inc.", status: "Saved" },
]


export default function OpportunitiesPage() {
  const [status, setStatus] = useState('all');

  const filteredApplications = trackedApplications.filter(app => {
    if (status === 'all') return true;
    return app.status.toLowerCase().replace(' ', '-') === status;
  });

  return (
    <AppShell>
      <div className="flex flex-1 flex-col gap-6">
        <Header />
        <main className="grid flex-1 items-start gap-8">
            <div>
              <h1 className="text-3xl font-bold">Internship & Scholarship Opportunities</h1>
              <p className="text-muted-foreground">
                Your profile has been matched with these opportunities.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                     <Card>
                        <CardHeader>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input placeholder="Search for internships, scholarships, or competitions..." className="pl-10" />
                            </div>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Briefcase /> AI-Recommended For You</CardTitle>
                             <CardDescription>Based on your skills, goals, and profile, here are your top matches.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            {recommendedOpportunities.map((opp, index) => (
                                <Card key={index} className="flex flex-col sm:flex-row items-start gap-4 p-4">
                                   <div className='p-3 rounded-lg bg-primary/10'>
                                        <Briefcase className='h-6 w-6 text-primary' />
                                    </div>
                                    <div className='flex-1'>
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-semibold">{opp.title}</h3>
                                            <Badge variant={opp.type === 'Internship' ? 'default' : 'secondary'}>{opp.type}</Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{opp.company}</p>
                                        <div className="mt-2 flex items-center gap-2 flex-wrap">
                                            {opp.skills.map(skill => (
                                                <Badge variant="outline" key={skill}>{skill}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-center sm:items-end w-full sm:w-auto mt-4 sm:mt-0">
                                        <p className="text-lg font-bold text-green-500">{opp.match}</p>
                                        <p className="text-xs text-muted-foreground">Match</p>
                                        <Button size="sm" className="mt-2 w-full sm:w-auto">View Details</Button>
                                    </div>
                                </Card>
                            ))}
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-8">
                    <Card>
                         <CardHeader>
                            <CardTitle className="flex items-center gap-2"><FileText /> Application Tracker</CardTitle>
                            <CardDescription>Manage your saved and submitted applications.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className='mb-4'>
                                <Select onValueChange={setStatus} defaultValue='all'>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Filter by status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All</SelectItem>
                                        <SelectItem value="saved">Saved</SelectItem>
                                        <SelectItem value="applied">Applied</SelectItem>
                                        <SelectItem value="under-review">Under Review</SelectItem>
                                        <SelectItem value="offered">Offered</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Opportunity</TableHead>
                                    <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredApplications.map(app => (
                                        <TableRow key={app.title}>
                                            <TableCell>
                                                <p className='font-medium'>{app.title}</p>
                                                <p className='text-xs text-muted-foreground'>{app.company}</p>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{app.status}</Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Bookmark /> Saved Reminders</CardTitle>
                            <CardDescription>Deadlines for opportunities you've saved.</CardDescription>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground space-y-3">
                            <p><strong>TechCorp Internship:</strong> Deadline in 5 days.</p>
                            <p><strong>DesignHub Challenge:</strong> Deadline in 12 days.</p>
                        </CardContent>
                    </Card>
                </div>

            </div>

        </main>
      </div>
    </AppShell>
  );
}
