
'use client';
import { useState, useEffect, useCallback, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  Play,
  Pause,
  RotateCcw,
  Coffee,
  BrainCircuit,
  Loader2,
  Eye,
  Zap,
  ArrowLeft,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateMicrobreakEncouragement } from '@/ai/flows/micro-break-ai-coach';
import { calculateAiFocusScore } from '@/ai/flows/ai-focus-score';
import { detectUserAttention } from '@/ai/flows/attention-detection';
import { findYoutubeVideo } from '@/ai/flows/ai-video-generation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';

type TimerState = 'idle' | 'focusing' | 'break';

const FOCUS_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;
const ATTENTION_CHECK_INTERVAL = 10000; // 10 seconds

function FocusSessionComponent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const topic = searchParams.get('topic') || 'the provided topic';
  const { toast } = useToast();
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const attentionIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [time, setTime] = useState(FOCUS_DURATION);
  const [timerState, setTimerState] = useState<TimerState>('idle');
  const [distractionCount, setDistractionCount] = useState(0);
  const [attentionFeedback, setAttentionFeedback] = useState<{ isAttentive: boolean; message: string; } | null>(null);
  
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoLoading, setVideoLoading] = useState(true);

  const [showCoach, setShowCoach] = useState(false);
  const [showScore, setShowScore] = useState(false);
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachMessage, setCoachMessage] = useState('');
  const [scoreLoading, setScoreLoading] = useState(false);
  const [scoreResult, setScoreResult] = useState<{ focusScore: number; summary: string; recommendations: string; } | null>(null);

  useEffect(() => {
    const fetchVideo = async () => {
        setVideoLoading(true);
        try {
            const result = await findYoutubeVideo({ topic });
            setVideoUrl(`https://www.youtube.com/embed/${result.youtubeVideoId}?autoplay=1`);
        } catch (error: any) {
            console.error('Video search failed:', error);
            const isBillingError = error.message?.includes('billing enabled');
            toast({
                title: 'Video Search Failed',
                description: isBillingError
                    ? 'This feature requires Google Cloud billing to be enabled. Please check your project settings.'
                    : 'Could not find a video for this topic. Please try another one.',
                variant: 'destructive',
            });
            router.push('/');
        } finally {
            setVideoLoading(false);
        }
    };
    if(topic) fetchVideo();
  }, [topic, router, toast]);

  const stopAttentionCheck = () => {
    if (attentionIntervalRef.current) {
      clearInterval(attentionIntervalRef.current);
      attentionIntervalRef.current = null;
    }
    setAttentionFeedback(null);
  };

  const startAttentionCheck = useCallback(() => {
    stopAttentionCheck();
    attentionIntervalRef.current = setInterval(async () => {
      if (videoRef.current && canvasRef.current && videoRef.current.readyState >= 3) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        if (context) {
          context.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageDataUri = canvas.toDataURL('image/jpeg');
          try {
            const result = await detectUserAttention({ imageDataUri });
            setAttentionFeedback({ isAttentive: result.isAttentive, message: result.feedback });
            if (!result.isAttentive) {
              setDistractionCount((prev) => prev + 1);
            }
          } catch (error) {
            console.error('Attention check failed:', error);
          }
        }
      }
    }, ATTENTION_CHECK_INTERVAL);
  }, []);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions for attention tracking.',
        });
      }
    };
    getCameraPermission();
    return () => {
      stopAttentionCheck();
    };
  }, [toast]);

  const startFocus = () => {
    setTimerState('focusing');
    setTime(FOCUS_DURATION);
    setDistractionCount(0);
    startAttentionCheck();
  };

  const startBreak = () => {
    setTimerState('break');
    setTime(BREAK_DURATION);
    stopAttentionCheck();
    setShowCoach(true);
  };

  const handleSessionEnd = () => {
    setTimerState('idle');
    stopAttentionCheck();
    setShowScore(true);
  };

  const resetTimer = () => {
    setTimerState('idle');
    setTime(FOCUS_DURATION);
    stopAttentionCheck();
    setDistractionCount(0);
  };

  useEffect(() => {
    if (timerState === 'idle') return;
    const interval = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(interval);
          if (timerState === 'focusing') startBreak();
          else handleSessionEnd();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerState]);

  const getCoachMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const mood = formData.get('mood') as string;
    if (!mood) {
      toast({ title: 'Select a mood', description: 'Please let the coach know how you feel.', variant: 'destructive' });
      return;
    }
    setCoachLoading(true);
    setCoachMessage('');
    try {
      const result = await generateMicrobreakEncouragement({ studentName: 'Alex', subject: topic, currentMood: mood });
      setCoachMessage(result.encouragementMessage);
    } catch (error) {
      toast({ title: 'AI Coach Error', description: 'Could not get encouragement. Please try again.', variant: 'destructive' });
    } finally {
      setCoachLoading(false);
    }
  };

  const getFocusScore = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const selfAssessment = formData.get('selfAssessment') as string;
    setScoreLoading(true);
    setScoreResult(null);
    try {
      const result = await calculateAiFocusScore({
        sessionLog: `Completed a 25-minute focus session on ${topic} with ${distractionCount} distraction(s) detected.`,
        distractionEvents: `AI detected ${distractionCount} potential distraction(s).`,
        selfAssessment,
      });
      setScoreResult(result);
    } catch (error) {
      toast({ title: 'AI Score Error', description: 'Could not calculate focus score. Please try again.', variant: 'destructive' });
    } finally {
      setScoreLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const progress =
    timerState === 'focusing' ? (FOCUS_DURATION - time) / FOCUS_DURATION :
    timerState === 'break' ? (BREAK_DURATION - time) / BREAK_DURATION : 0;

  return (
    <div className="flex h-screen w-screen flex-col bg-background text-foreground">
        <header className="flex h-16 items-center justify-between border-b px-4 md:px-6">
            <div className="flex items-center gap-2">
                <Logo />
                <h1 className="text-xl font-bold">FocusFlow Session</h1>
            </div>
            <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">End Session</span>
            </Button>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center p-4 md:p-6 gap-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight">Focusing on: {topic}</h2>
                <p className="text-muted-foreground">Here is an AI-recommended video to help you learn.</p>
            </div>

            <div className="w-full max-w-4xl aspect-video bg-muted rounded-lg overflow-hidden relative shadow-2xl">
                {videoLoading ? (
                    <div className="flex flex-col items-center justify-center h-full gap-4">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-muted-foreground">Finding the best YouTube video for you...</p>
                    </div>
                ) : (
                    videoUrl && <iframe 
                        src={videoUrl}
                        title="YouTube video player" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen 
                        className="w-full h-full"
                    />
                )}
            </div>

            <div className="flex items-center gap-8">
                <div className="relative h-48 w-48">
                    <svg className="h-full w-full" viewBox="0 0 100 100">
                    <circle className="stroke-current text-muted" strokeWidth="7" cx="50" cy="50" r="45" fill="transparent"></circle>
                    <circle
                        className="progress-ring__circle stroke-current text-primary"
                        strokeWidth="7" strokeLinecap="round" cx="50" cy="50" r="45" fill="transparent"
                        strokeDasharray="283" strokeDashoffset={283 - progress * 283} transform="rotate(-90 50 50)"
                    ></circle>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold tracking-tighter">{formatTime(time)}</span>
                    <span className="text-sm text-muted-foreground">
                        {timerState === 'focusing' ? 'Focusing' : timerState === 'break' ? 'On a Break' : 'Ready?'}
                    </span>
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                     {timerState === 'idle' && (
                        <Button size="lg" onClick={startFocus} disabled={hasCameraPermission === false || videoLoading}>
                            <Play className="mr-2 h-5 w-5" /> Start Session
                        </Button>
                        )}
                        {timerState !== 'idle' && (
                        <>
                            <Button size="lg" variant="outline" onClick={handleSessionEnd}>
                            <Pause className="mr-2 h-5 w-5" /> End Session
                            </Button>
                            <Button size="lg" variant="ghost" onClick={resetTimer}>
                            <RotateCcw className="mr-2 h-5 w-5" /> Reset Timer
                            </Button>
                        </>
                        )}
                </div>
                 <div className="relative w-64 h-36">
                    <video ref={videoRef} className="w-full h-full rounded-md bg-muted" autoPlay muted />
                    <canvas ref={canvasRef} className="hidden" />
                    {hasCameraPermission === false && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/50">
                            <Alert variant="destructive" className="w-auto text-xs">
                                <AlertTitle>No Camera</AlertTitle>
                            </Alert>
                        </div>
                    )}
                    {attentionFeedback && (
                        <div className={cn("absolute bottom-1 left-1 flex items-center gap-1 rounded-full bg-background/80 px-2 py-0.5 text-xs shadow backdrop-blur-sm", attentionFeedback.isAttentive ? "text-green-600" : "text-amber-600")}>
                            {attentionFeedback.isAttentive ? <Eye className="h-3 w-3" /> : <Zap className="h-3 w-3" />}
                            <span>{attentionFeedback.message}</span>
                        </div>
                    )}
                </div>
            </div>
        </main>
      
      <Dialog open={showCoach} onOpenChange={setShowCoach}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Coffee /> Micro-break Coach</DialogTitle>
            <DialogDescription>A quick boost to get you ready for the next round.</DialogDescription>
          </DialogHeader>
          <form onSubmit={getCoachMessage} className="space-y-4">
            <RadioGroup name="mood" defaultValue="neutral">
              <Label>How are you feeling?</Label>
              <div className="flex items-center space-x-2"><RadioGroupItem value="motivated" id="r1" /><Label htmlFor="r1">Motivated</Label></div>
              <div className="flex items-center space-x-2"><RadioGroupItem value="neutral" id="r2" /><Label htmlFor="r2">Neutral</Label></div>
              <div className="flex items-center space-x-2"><RadioGroupItem value="tired" id="r3" /><Label htmlFor="r3">A bit tired</Label></div>
            </RadioGroup>
            <Button type="submit" disabled={coachLoading}>{coachLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Get Encouragement</Button>
          </form>
          {coachMessage && <div className="mt-4 rounded-lg border bg-muted p-4 text-sm">{coachMessage}</div>}
          <DialogFooter><Button onClick={() => { setShowCoach(false); startFocus(); }}>Start Next Focus</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showScore} onOpenChange={setShowScore}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><BrainCircuit /> AI Focus Score</DialogTitle>
            <DialogDescription>Let's see how this session went.</DialogDescription>
          </DialogHeader>
          {!scoreResult ? (
            <form onSubmit={getFocusScore} className="space-y-4">
              <div className="space-y-2"><Label>Distractions Detected by AI</Label><Input value={`${distractionCount} time(s)`} disabled /></div>
              <div className="space-y-2"><Label htmlFor="selfAssessment">How focused were you?</Label><Textarea id="selfAssessment" name="selfAssessment" placeholder="e.g., Pretty focused at the start, but lost some steam near the end." /></div>
              <Button type="submit" disabled={scoreLoading}>{scoreLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Calculate Score</Button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="text-center"><p className="text-muted-foreground">Your Focus Score</p><p className="text-6xl font-bold text-primary">{scoreResult.focusScore}</p></div>
              <div><h4 className="font-semibold">Summary</h4><p className="text-sm text-muted-foreground">{scoreResult.summary}</p></div>
              <div><h4 className="font-semibold">Recommendations</h4><p className="text-sm text-muted-foreground">{scoreResult.recommendations}</p></div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => { setShowScore(false); router.push('/'); }}>Back to Dashboard</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function FocusSessionPage() {
    return (
      <Suspense fallback={<div className="flex h-screen w-screen items-center justify-center"><Loader2 className="h-12 w-12 animate-spin" /></div>}>
        <FocusSessionComponent />
      </Suspense>
    );
}

    