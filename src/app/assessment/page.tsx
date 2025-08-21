
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { useToast } from '@/hooks/use-toast';
import {
  determineLearningStyle,
  type LearningStyleAssessmentOutput,
} from '@/ai/flows/psychological-assessment';
import { Loader2, ArrowRight } from 'lucide-react';

export default function AssessmentPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<LearningStyleAssessmentOutput | null>(
    null
  );

  useEffect(() => {
    const runAssessment = async () => {
      const data = localStorage.getItem('onboardingData');
      if (!data) {
        toast({
          title: 'Missing Data',
          description:
            'Onboarding data not found. Redirecting to start...',
          variant: 'destructive',
        });
        router.push('/onboarding');
        return;
      }

      try {
        const input = JSON.parse(data);
        const assessmentResult = await determineLearningStyle(input);
        setResult(assessmentResult);
      } catch (error) {
        console.error('Assessment failed:', error);
        toast({
          title: 'Assessment Failed',
          description: 'Could not determine learning style. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    runAssessment();
  }, [router, toast]);

  const handleContinue = () => {
    // Clean up local storage and move to the main app
    localStorage.removeItem('onboardingData');
    router.push('/');
  };

  const getLearningStyleInfo = (style: string | undefined) => {
    switch (style) {
        case 'visual':
            return { title: "Visual Learner", icon: "🎨", description: "You learn best through seeing. Diagrams, charts, and videos will be your best friends." };
        case 'auditory':
            return { title: "Auditory Learner", icon: "🎧", description: "You learn best through hearing. Lectures, discussions, and audiobooks will be highly effective for you." };
        case 'kinesthetic':
            return { title: "Kinesthetic Learner", icon: "🖐️", description: "You learn best by doing. Hands-on activities, experiments, and practical application will help you succeed." };
        case 'reading-writing':
            return { title: "Reading/Writing Learner", icon: "✍️", description: "You learn best by reading and writing. Taking detailed notes, reading articles, and writing summaries will be your key to success." };
        default:
            return { title: "Determining Style...", icon: "🤔", description: "Analyzing your responses to tailor your learning journey." };
    }
  }

  const { title, icon, description } = getLearningStyleInfo(result?.learningStyle);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[450px]">
        <div className="flex flex-col space-y-2 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Logo />
            <h1 className="text-2xl font-semibold tracking-tight">FocusFlow</h1>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Learning Style</CardTitle>
            <CardDescription>
              Based on your answers, we've tailored a path just for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center text-center space-y-4">
            {loading ? (
              <>
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">
                  Analyzing your profile...
                </p>
              </>
            ) : (
              <>
                <div className="text-6xl">{icon}</div>
                <h2 className="text-2xl font-bold">{title}</h2>
                <p className="text-muted-foreground px-4">
                  {description}
                </p>
                <div className="w-full text-left p-4 bg-muted/50 rounded-lg border">
                    <p className="text-sm font-semibold">AI Justification:</p>
                    <p className="text-sm text-muted-foreground italic">"{result?.justification}"</p>
                </div>
              </>
            )}
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              onClick={handleContinue}
              disabled={loading}
            >
              Continue to Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
