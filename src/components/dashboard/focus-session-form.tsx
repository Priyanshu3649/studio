
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { BrainCircuit } from 'lucide-react';

export function FocusSessionForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast({
        title: 'Topic is required',
        description: 'Please enter a topic to start a focus session.',
        variant: 'destructive',
      });
      return;
    }
    const encodedTopic = encodeURIComponent(topic);
    router.push(`/focus-session?topic=${encodedTopic}`);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="space-y-2">
        <Label htmlFor="topic">What would you like to focus on?</Label>
        <Input
          id="topic"
          name="topic"
          placeholder="e.g., Photosynthesis, The Pythagorean Theorem, etc."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />
      </div>
      <Button type="submit">
        <BrainCircuit className="mr-2 h-4 w-4" />
        Start Immersive Session
      </Button>
    </form>
  );
}
