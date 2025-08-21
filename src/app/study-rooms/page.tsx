
'use client';

import { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { Header } from '@/components/header';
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
import { Search, Users, Video, PlusCircle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const mockRooms = [
    { name: "Quantum Physics AMA", members: 12, mode: "Q&A" },
    { name: "Calculus II Grind", members: 8, mode: "Silent Co-Study" },
    { name: "Organic Chemistry Review", members: 21, mode: "Q&A" },
    { name: "Finals Week Focus Zone", members: 35, mode: "Silent Co-Study" },
]

export default function StudyRoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  const handleJoinClick = (roomName: string) => {
    setSelectedRoom(roomName);
  };

  const handleJoinConfirm = () => {
    // Here you would add the logic to actually join the room
    // For now, we'll just close the dialog.
    console.log(`Joining ${selectedRoom}...`);
    setSelectedRoom(null);
  };

  return (
    <AppShell>
      <div className="flex flex-1 flex-col gap-6">
        <Header />
        <main className="grid flex-1 items-start gap-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold">Virtual Study Rooms</h1>
              <p className="text-muted-foreground">
                Collaborate, focus, and learn together in a shared space.
              </p>
            </div>
            <div className='flex gap-2'>
                 <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create a Room
                </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search for rooms by topic..." className="pl-10" />
                </div>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                {mockRooms.map((room, index) => (
                    <Card key={index}>
                        <CardHeader className='flex-row items-center gap-4 space-y-0'>
                            <div className='p-3 rounded-lg bg-primary/10'>
                                <Users className='h-6 w-6 text-primary' />
                            </div>
                            <div>
                                <CardTitle>{room.name}</CardTitle>
                                <CardDescription>{room.mode}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardFooter className='justify-between'>
                            <div className='flex items-center text-sm text-muted-foreground'>
                                <Users className='h-4 w-4 mr-1' /> {room.members} members online
                            </div>
                            <Button variant="outline" onClick={() => handleJoinClick(room.name)}>
                                <Video className="mr-2 h-4 w-4" />
                                Join Room
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </CardContent>
          </Card>
        </main>
      </div>
      <AlertDialog open={!!selectedRoom} onOpenChange={(open) => !open && setSelectedRoom(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Join Study Room?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to join the "{selectedRoom}" study room?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedRoom(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleJoinConfirm}>Join</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
}
