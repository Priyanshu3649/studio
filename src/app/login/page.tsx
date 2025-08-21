
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Logo } from '@/components/logo';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, ChevronRight } from 'lucide-react';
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

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  // Common state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Sign up state
  const [name, setName] = useState('');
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


  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await updateProfile(userCredential.user, { displayName: name });
      
      // Here you would typically save the additional user data to Firestore
      // For now, we'll just toast a success message and redirect
      
      toast({
        title: 'Account Created',
        description: "You're all set! Welcome to FocusFlow.",
      });
      router.push('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: 'Logged In',
        description: 'Welcome back!',
      });
      router.push('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[450px]">
        <div className="flex flex-col space-y-2 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Logo />
            <h1 className="text-2xl font-semibold tracking-tight">FocusFlow</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Your personalized journey to academic excellence starts here.
          </p>
        </div>
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <form onSubmit={handleLogin}>
              <Card>
                <CardHeader>
                  <CardTitle>Login</CardTitle>
                  <CardDescription>
                    Welcome back! Please login to your account.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="m@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input
                      id="login-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full">
                    Login
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </TabsContent>
          <TabsContent value="signup">
            <form onSubmit={handleSignUp}>
              <Card>
                <CardHeader>
                  <CardTitle>Create Your Profile</CardTitle>
                  <CardDescription>
                    Tell us a bit about yourself to personalize your experience.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Section 1: Basic Info */}
                  <div className="space-y-4">
                     <h3 className="text-sm font-medium text-muted-foreground">Basic Information</h3>
                    <div className="space-y-2">
                      <Label htmlFor="signup-name">Full Name</Label>
                      <Input
                        id="signup-name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="signup-email">Email</Label>
                          <Input
                            id="signup-email"
                            type="email"
                            placeholder="m@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="signup-password">Password</Label>
                            <Input
                                id="signup-password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>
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
                    <h3 className="text-sm font-medium text-muted-foreground">Education Details</h3>
                     <div className="space-y-2">
                        <Label htmlFor="educationLevel">Current Education Level</Label>
                        <Select onValueChange={setEducationLevel} value={educationLevel}>
                            <SelectTrigger id="educationLevel">
                                <SelectValue placeholder="Select your education level" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="nursery">Pre-school/Nursery</SelectItem>
                                <SelectItem value="k-12">K-12 (Primary/Secondary)</SelectItem>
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
                        <Label htmlFor="prevScores">Previous Year's Grades/Scores</Label>
                        <Textarea
                          id="prevScores"
                          placeholder="e.g., Math: A, Science: 85%, etc. (optional)"
                          value={prevScores}
                          onChange={(e) => setPrevScores(e.target.value)}
                        />
                      </div>
                  </div>

                  <Separator />

                   {/* Section 3: Learning Style & Preferences */}
                   <div className="space-y-4">
                    <h3 className="text-sm font-medium text-muted-foreground">Learning Preferences</h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="learningStyle">Preferred Learning Style</Label>
                            <Select onValueChange={setLearningStyle} value={learningStyle}>
                                <SelectTrigger id="learningStyle">
                                    <SelectValue placeholder="Select a style" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="visual">Visual (diagrams, charts)</SelectItem>
                                    <SelectItem value="auditory">Auditory (lectures, discussions)</SelectItem>
                                    <SelectItem value="kinesthetic">Kinesthetic (hands-on activities)</SelectItem>
                                    <SelectItem value="reading-writing">Reading/Writing (notes, articles)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="studyEnvironment">Ideal Study Environment</Label>
                             <Select onValueChange={setStudyEnvironment} value={studyEnvironment}>
                                <SelectTrigger id="studyEnvironment">
                                    <SelectValue placeholder="Select an environment" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="quiet">A quiet place</SelectItem>
                                    <SelectItem value="music">With background music</SelectItem>
                                    <SelectItem value="cafe">A busy place like a cafe</SelectItem>
                                    <SelectItem value="group">In a study group</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                     </div>
                      <div className="space-y-2">
                        <Label>How confident are you about your previous knowledge?</Label>
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Not Confident</span>
                            <span>Very Confident</span>
                        </div>
                        <Slider
                            value={[confidence]}
                            onValueChange={(value) => setConfidence(value)}
                            max={100}
                            step={1}
                        />
                      </div>
                       <div className="space-y-2">
                        <Label htmlFor="studyTime">How much time do you usually study per week?</Label>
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
                        <h3 className="text-sm font-medium text-muted-foreground">Goals & Interests</h3>
                         <div className="space-y-2">
                            <Label htmlFor="learningGoal">What is your primary learning goal?</Label>
                            <Input
                                id="learningGoal"
                                placeholder="e.g., Ace my exams, learn a new skill"
                                value={learningGoal}
                                onChange={(e) => setLearningGoal(e.target.value)}
                            />
                         </div>
                         <div className="space-y-2">
                            <Label htmlFor="subjects">Favorite & Least Favorite Subjects</Label>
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
                    Create My Account <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </TabsContent>
        </Tabs>
        {error && (
          <Alert variant="destructive" className="mt-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Authentication Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
