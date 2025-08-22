
'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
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
import { Loader2, Wand2, FileUp, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { provideAiNoteAnalysis } from '@/ai/flows/ai-note-analysis';
import { summarizeNotes } from '@/ai/flows/offline-note-summarization';
import { generateScript } from '@/ai/flows/script-generator';
import { ScrollArea } from '../ui/scroll-area';

export function AiTools() {
  const { toast } = useToast();
  const [noteAnalysisLoading, setNoteAnalysisLoading] = useState(false);
  const [noteAnalysisResult, setNoteAnalysisResult] = useState('');
  const [noteText, setNoteText] = useState('');

  const [summarizerLoading, setSummarizerLoading] = useState(false);
  const [summarizerResult, setSummarizerResult] = useState('');
  const [noteFile, setNoteFile] = useState<File | null>(null);

  const [scriptLoading, setScriptLoading] = useState(false);
  const [scriptResult, setScriptResult] = useState('');
  const [scriptTopic, setScriptTopic] = useState('');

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

  const handleScriptGeneration = async () => {
    if (!scriptTopic.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a topic for the script.',
        variant: 'destructive',
      });
      return;
    }
    setScriptLoading(true);
    setScriptResult('');
    try {
      const result = await generateScript({ topic: scriptTopic });
      setScriptResult(result.script);
    } catch (error) {
      toast({
        title: 'Error Generating Script',
        description:
          'There was an issue with the AI script generator. Please try again.',
        variant: 'destructive',
      });
      console.error(error);
    } finally {
      setScriptLoading(false);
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
      id: 'script-generator',
      title: 'Presentation Script Generator',
      description: 'Generate an explanatory script for any topic.',
      icon: FileText,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="script-topic">Topic</Label>
              <Input
                id="script-topic"
                placeholder="e.g., The water cycle"
                value={scriptTopic}
                onChange={(e) => setScriptTopic(e.target.value)}
              />
            </div>
            <Button
              onClick={handleScriptGeneration}
              disabled={scriptLoading}
              className="w-full"
            >
              {scriptLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <FileText className="mr-2 h-4 w-4" />
              )}
              Generate Script
            </Button>
          </div>
          <div className="relative">
            <Card className="h-96">
              <CardHeader>
                <CardTitle className="text-lg">Generated Script</CardTitle>
              </CardHeader>
              <CardContent>
                {scriptLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : scriptResult ? (
                  <ScrollArea className="h-72">
                    <div className="prose prose-sm dark:prose-invert max-w-none pr-4">
                      <ReactMarkdown>{scriptResult}</ReactMarkdown>
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">
                      Your script will appear here.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      ),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Tools</CardTitle>
        <CardDescription>
          Leverage AI to enhance your study sessions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {tools.map((tool) => (
            <AccordionItem value={tool.id} key={tool.id}>
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <tool.icon className="h-5 w-5 text-primary" />
                  <p className="text-base font-semibold">{tool.title}</p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4">
                <p className="mb-4 text-sm text-muted-foreground">
                  {tool.description}
                </p>
                {tool.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
