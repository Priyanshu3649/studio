
'use client';

import { useState } from 'react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Logo } from '@/components/logo';
import { ChevronRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [age, setAge] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [course, setCourse] = useState('');
  const [prevScores, setPrevScores] = useState('');
  const [confidence, setConfidence] = useState([50]);
  const [studyTime, setStudyTime] = useState('');
  const [learningStyle, setLearningStyle] = useState('');
  const [studyEnvironment, setStudyEnvironment] = useState('');
  const [learningGoal, setLearningGoal] = useState('');
  const [subjects, setSubjects] = useState('');
  const [hobbies, setHobbies] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const onboardingData = {
        age,
        educationLevel,
        course,
        prevScores,
        confidence: confidence[0],
        studyTime,
        learningStyle,
        studyEnvironment,
        learningGoal,
        subjects,
        hobbies,
      };
      localStorage.setItem('onboardingData', JSON.stringify(onboardingData));

      toast({
        title: 'Assessment Submitted!',
        description: 'Analyzing your results to determine your learning style.',
      });

      router.push('/assessment');
    } catch (error) {
      toast({
        title: 'Something went wrong',
        description: 'Could not save your assessment. Please try again.',
        variant: 'destructive',
      });
      console.error(error);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[550px]">
        <div className="flex flex-col space-y-2 text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Logo />
            <h1 className="text-2xl font-semibold tracking-tight">
              FocusFlow
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Answer these questions to help us understand how you learn best.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Psychological Assessment</CardTitle>
              <CardDescription>
                Your responses help our AI tailor the experience just for you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Section 1: Basic Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground">
                  About You
                </h3>
                <div className="space-y-2">
                  <Label htmlFor="signup-age">Age</Label>
                  <Input
                    id="signup-age"
                    type="number"
                    placeholder="18"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Separator />

              {/* Section 2: Education Details */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Education Details
                </h3>
                <div className="space-y-2">
                  <Label htmlFor="educationLevel">
                    Current Education Level
                  </Label>
                  <Select
                    onValueChange={setEducationLevel}
                    value={educationLevel}
                    required
                  >
                    <SelectTrigger id="educationLevel">
                      <SelectValue placeholder="Select your education level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nursery">
                        Pre-school/Nursery
                      </SelectItem>
                      <SelectItem value="k-12">
                        K-12 (Primary/Secondary)
                      </SelectItem>
                      <SelectItem value="ug">Undergraduate (UG)</SelectItem>
                      <SelectItem value="pg">Postgraduate (PG)</SelectItem>
                      <SelectItem value="phd">Doctorate (PhD)</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="course">Class / Course Name</Label>
                  <Input
                    id="course"
                    placeholder="e.g., Class 10, B.Sc. Physics, etc."
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prevScores">
                    Previous Year&apos;s Grades/Scores (Optional)
                  </Label>
                  <Textarea
                    id="prevScores"
                    placeholder="e.g., Math: A, Science: 85%"
                    value={prevScores}
                    onChange={(e) => setPrevScores(e.target.value)}
                  />
                </div>
              </div>

              <Separator />

              {/* Section 3: Learning Style & Preferences */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Learning Preferences
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="learningStyle">
                      Preferred Learning Style
                    </Label>
                    <Select
                      onValueChange={setLearningStyle}
                      value={learningStyle}
                    >
                      <SelectTrigger id="learningStyle">
                        <SelectValue placeholder="Select a style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="visual">
                          Visual (diagrams, charts)
                        </SelectItem>
                        <SelectItem value="auditory">
                          Auditory (lectures, discussions)
                        </SelectItem>
                        <SelectItem value="kinesthetic">
                          Kinesthetic (hands-on activities)
                        </SelectItem>
                        <SelectItem value="reading-writing">
                          Reading/Writing (notes, articles)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="studyEnvironment">
                      Ideal Study Environment
                    </Label>
                    <Select
                      onValueChange={setStudyEnvironment}
                      value={studyEnvironment}
                    >
                      <SelectTrigger id="studyEnvironment">
                        <SelectValue placeholder="Select an environment" />
                      </Trigger>
                      <SelectContent>
                        <SelectItem value="quiet">A quiet place</SelectItem>
                        <SelectItem value="music">
                          With background music
                        </SelectItem>
                        <SelectItem value="cafe">
                          A busy place like a cafe
                        </SelectItem>
                        <SelectItem value="group">In a study group</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>
                    How confident are you about your previous knowledge?
                  </Label>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Not Confident</span>
                    <span>Very Confident</span>
                  </div>
                  <Slider
                    value={confidence}
                    onValueChange={setConfidence}
                    max={100}
                    step={1}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studyTime">
                    How much time can you study per week?
                  </Label>
                  <Input
                    id="studyTime"
                    placeholder="e.g., 10 hours"
                    value={studyTime}
                    onChange={(e) => setStudyTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Separator />

              {/* Section 4: Goals and Interests */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Goals & Interests
                </h3>
                <div className="space-y-2">
                  <Label htmlFor="learningGoal">
                    What is your primary learning goal?
                  </Label>
                  <Input
                    id="learningGoal"
                    placeholder="e.g., Ace my exams, learn a new skill"
                    value={learningGoal}
                    onChange={(e) => setLearningGoal(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subjects">
                    Favorite & Least Favorite Subjects
                  </Label>
                  <Textarea
                    id="subjects"
                    placeholder="e.g., Love: Physics, Dislike: History"
                    value={subjects}
                    onChange={(e) => setSubjects(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hobbies">Hobbies & Interests</Label>
                  <Textarea
                    id="hobbies"
                    placeholder="e.g., Playing guitar, hiking, video games"
                    value={hobbies}
                    onChange={(e) => setHobbies(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">
                Submit & See My Learning Style{' '}
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </div>
  );
}
