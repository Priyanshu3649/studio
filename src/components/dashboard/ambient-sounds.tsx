'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Wind, Droplets, Coffee } from 'lucide-react';

const sounds = [
  {
    name: 'Rain',
    Icon: Droplets,
    url: 'https://cdn.pixabay.com/audio/2022/11/11/audio_a2b449b2ab.mp3',
  },
  {
    name: 'Forest',
    Icon: Wind,
    url: 'https://cdn.pixabay.com/audio/2023/09/27/audio_f5e6b9e28c.mp3',
  },
  {
    name: 'Cafe',
    Icon: Coffee,
    url: 'https://cdn.pixabay.com/audio/2022/07/22/audio_c38d314a67.mp3',
  },
];

export function AmbientSounds() {
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audioRef inside useEffect to ensure it runs only on the client
    if (!audioRef.current) {
      const audio = new Audio();
      audio.loop = true;
      audioRef.current = audio;
    }

    return () => {
      // Cleanup function to pause audio when component unmounts
      audioRef.current?.pause();
    };
  }, []);

  const toggleSound = (soundName: string, url: string) => {
    if (activeSound === soundName) {
      audioRef.current?.pause();
      setActiveSound(null);
    } else {
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play().catch(console.error);
        setActiveSound(soundName);
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ambient Soundscapes</CardTitle>
        <CardDescription>
          Pick a background sound to help you focus.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {sounds.map(({ name, Icon, url }) => (
          <Button
            key={name}
            variant={activeSound === name ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => toggleSound(name, url)}
          >
            {activeSound === name ? (
              <Pause className="mr-2 h-4 w-4" />
            ) : (
              <Play className="mr-2 h-4 w-4" />
            )}
            <Icon className="mr-2 h-4 w-4 text-muted-foreground" />
            {name}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
