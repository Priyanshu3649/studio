
'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { BotMessageSquare, Loader2 } from 'lucide-react';
import { generatePersonalizedStudySchedules } from '@/ai/flows/ai-mentor';

export function AiMentorForm() {
  const { toast } = useToast();
  const [mentorLoading, setMentorLoading] = useState(false);
  const [mentorResult, setMentorResult] = useState('');

  const handleMentor = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMentorLoading(true);
    setMentorResult('');
    try {
      const formData = new FormData(event.currentTarget);
      const input = {
        learningStyle: formData.get('learningStyle') as string,
        progress: formData.get('progress') as string,
        subject: formData.get('subject') as string,
        availableTime: formData.get('availableTime') as string,
      };

      if (!input.subject || !input.availableTime) {
        toast({
          title: 'Missing fields',
          description: 'Please fill out all required fields.',
          variant: 'destructive',
        });
        setMentorLoading(false);
        return;
      }
      const result = await generatePersonalizedStudySchedules(input);
      setMentorResult(result.schedule);
    } catch (error) {
      toast({
        title: 'Error Generating Schedule',
        description:
          'There was an issue with the AI mentor. Please try again.',
        variant: 'destructive',
      });
      console.error(error);
    } finally {
      setMentorLoading(false);
    }
  };

  return (
    <>
      <form className="grid gap-4" onSubmit={handleMentor}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              name="subject"
              placeholder="e.g., Algebra II"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="availableTime">Available Time</Label>
            <Input
              id="availableTime"
              name="availableTime"
              placeholder="e.g., 2 hours daily"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="learningStyle">Learning Style</Label>
            <Select name="learningStyle" defaultValue="visual">
              <SelectTrigger id="learningStyle">
                <SelectValue placeholder="Select style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="visual">Visual</SelectItem>
                <SelectItem value="auditory">Auditory</SelectItem>
                <SelectItem value="kinesthetic">Kinesthetic</SelectItem>
                <SelectItem value="reading">Reading/Writing</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="progress">Current Progress</Label>
            <Input
              id="progress"
              name="progress"
              placeholder="e.g., Just started Chapter 3"
            />
          </div>
        </div>
        <Button type="submit" disabled={mentorLoading}>
          {mentorLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <BotMessageSquare className="mr-2 h-4 w-4" />
          )}
          Generate Study Plan
        </Button>
      </form>
      {mentorResult && (
        <Card className="mt-6 bg-muted/50">
          <CardHeader>
            <CardTitle className="text-lg">
              Your Personalized Study Plan
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm dark:prose-invert max-w-none">
            <ReactMarkdown>{mentorResult}</ReactMarkdown>
          </CardContent>
        </Card>
      )}
    </>
  );
}
