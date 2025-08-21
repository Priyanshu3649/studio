'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Loader2, Wand2, FileUp, BotMessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { provideAiNoteAnalysis } from '@/ai/flows/ai-note-analysis';
import { summarizeNotes } from '@/ai/flows/offline-note-summarization';
import { generatePersonalizedStudySchedules } from '@/ai/flows/ai-mentor';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { cn } from '@/lib/utils';

export function AiTools() {
  const { toast } = useToast();
  const [noteAnalysisLoading, setNoteAnalysisLoading] = useState(false);
  const [noteAnalysisResult, setNoteAnalysisResult] = useState('');
  const [noteText, setNoteText] = useState('');

  const [summarizerLoading, setSummarizerLoading] = useState(false);
  const [summarizerResult, setSummarizerResult] = useState('');
  const [noteFile, setNoteFile] = useState<File | null>(null);

  const [mentorLoading, setMentorLoading] = useState(false);
  const [mentorResult, setMentorResult] = useState('');

  const handleNoteAnalysis = async () => {
    if (!noteText.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter some notes to analyze.',
        variant: 'destructive',
      });
      return;
    }
    setNoteAnalysisLoading(true);
    setNoteAnalysisResult('');
    try {
      const result = await provideAiNoteAnalysis({ notes: noteText });
      setNoteAnalysisResult(result.feedback);
    } catch (error) {
      toast({
        title: 'Error Analyzing Notes',
        description:
          'There was an issue with the AI analysis. Please try again.',
        variant: 'destructive',
      });
      console.error(error);
    } finally {
      setNoteAnalysisLoading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNoteFile(file);
    }
  };

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleNoteSummarization = async () => {
    if (!noteFile) {
      toast({
        title: 'Error',
        description: 'Please upload a file to summarize.',
        variant: 'destructive',
      });
      return;
    }
    setSummarizerLoading(true);
    setSummarizerResult('');
    try {
      const dataUri = await fileToDataUri(noteFile);
      const result = await summarizeNotes({ noteDataUri: dataUri });
      setSummarizerResult(result.summary);
    } catch (error) {
      toast({
        title: 'Error Summarizing Note',
        description:
          'There was an issue with the AI summarization. Please try again.',
        variant: 'destructive',
      });
      console.error(error);
    } finally {
      setSummarizerLoading(false);
    }
  };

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

  const tools = [
    {
      id: 'note-analysis',
      title: 'AI Note Analysis',
      description: 'Get feedback on your note-taking.',
      icon: Wand2,
      content: (
        <div className="grid gap-4">
          <Textarea
            placeholder="Paste your notes here..."
            className="h-32"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
          <Button onClick={handleNoteAnalysis} disabled={noteAnalysisLoading}>
            {noteAnalysisLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Analyze Notes
          </Button>
          {noteAnalysisResult && (
            <Card className="bg-muted/50">
              <CardHeader>
                <CardTitle className="text-lg">Analysis Feedback</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{noteAnalysisResult}</p>
              </CardContent>
            </Card>
          )}
        </div>
      ),
    },
    {
      id: 'summarizer',
      title: 'Handwritten Note Summarizer',
      description: 'Upload an image of your notes for a quick summary.',
      icon: FileUp,
      content: (
        <div className="grid gap-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="note-file">Upload Handwritten Notes</Label>
            <Input
              id="note-file"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
          <Button
            onClick={handleNoteSummarization}
            disabled={summarizerLoading}
          >
            {summarizerLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <FileUp className="mr-2 h-4 w-4" />
            )}
            Summarize Note
          </Button>
          {summarizerResult && (
            <Card className="bg-muted/50">
              <CardHeader>
                <CardTitle className="text-lg">Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{summarizerResult}</p>
              </CardContent>
            </Card>
          )}
        </div>
      ),
    },
    {
      id: 'mentor',
      title: 'AI Mentor',
      description: 'Get a personalized study plan.',
      icon: BotMessageSquare,
      content: (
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
            <Card className="mt-4 bg-muted/50">
              <CardHeader>
                <CardTitle className="text-lg">
                  Your Personalized Study Plan
                </CardTitle>
              </CardHeader>
              <CardContent
                className="prose prose-sm dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: mentorResult }}
              />
            </Card>
          )}
        </>
      ),
    },
  ];

  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle>AI-Powered Tools</CardTitle>
        <CardDescription>
          Leverage AI to enhance your study sessions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" defaultValue="note-analysis">
          {tools.map((tool) => (
            <AccordionItem value={tool.id} key={tool.id}>
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <tool.icon className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-base font-semibold">{tool.title}</p>
                    <p className="text-sm text-muted-foreground text-left">
                      {tool.description}
                    </p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4">{tool.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
