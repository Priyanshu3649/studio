
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Video, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateAiVideo } from '@/ai/flows/ai-animated-video-generation';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export function VideoGenerator() {
  const { toast } = useToast();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const handleGenerateVideo = async () => {
    if (!prompt.trim()) {
      toast({
        title: 'Prompt is required',
        description: 'Please enter a prompt to generate a video.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setVideoUrl(null);
    try {
      const result = await generateAiVideo({ prompt });
      setVideoUrl(result.videoUrl);
      toast({
        title: 'Video Generated!',
        description: 'Your AI-powered video is ready.',
      });
    } catch (error: any) {
      console.error(error);
      const isBillingError = error.message?.includes('billing enabled');
      toast({
        title: 'Video Generation Failed',
        description: isBillingError
            ? 'This feature requires Google Cloud billing to be enabled. Please check your project settings.'
            : 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Video Generator</CardTitle>
        <CardDescription>
          Create a short animated video from a text prompt.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Input
            placeholder="e.g., A majestic dragon soaring over a mystical forest"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={loading}
          />
          <Button
            className="w-full"
            onClick={handleGenerateVideo}
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Video className="mr-2 h-4 w-4" />
            )}
            {loading ? 'Generating Video...' : 'Generate Video'}
          </Button>
        </div>

        {loading && (
             <Alert>
                <Loader2 className="h-4 w-4 animate-spin" />
                <AlertTitle>Generation in Progress</AlertTitle>
                <AlertDescription>
                    This may take up to a minute. Please wait.
                </AlertDescription>
            </Alert>
        )}

        {videoUrl && (
          <div className="mt-4">
            <video controls src={videoUrl} className="w-full rounded-md" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
