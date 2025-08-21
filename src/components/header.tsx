
'use client';
import Link from 'next/link';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThemeToggle } from './theme-toggle';
import { AiChatbotSheet } from './ai-chatbot-sheet';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useEffect, useState } from 'react';

export function Header() {
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const displayName = user?.displayName || 'there';

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-0">
      <SidebarTrigger className="sm:hidden" />
      <div className="flex-1">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back, {displayName}!</h1>
        <p className="text-muted-foreground">Ready to crush your goals today?</p>
      </div>
      <div className="flex items-center gap-2">
        <AiChatbotSheet />
        <ThemeToggle />
        <Link href="/settings">
          <Avatar className="hidden h-9 w-9 sm:flex">
            <AvatarImage src={user?.photoURL || "https://placehold.co/100x100.png"} alt="Avatar" data-ai-hint="student avatar" />
            <AvatarFallback>{displayName?.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
