
'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  BotMessageSquare,
  Users,
  Settings,
  Briefcase,
  BarChart,
  LogOut,
} from 'lucide-react';
import { Logo } from './logo';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useEffect, useState } from 'react';
import React from 'react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';

const menuItems = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/ai-mentor',
    label: 'AI Mentor',
    icon: BotMessageSquare,
  },
  {
    href: '/study-rooms',
    label: 'Study Rooms',
    icon: Users,
  },
  {
    href: '/opportunities',
    label: 'Opportunities',
    icon: Briefcase,
  },
  {
    href: '/parental-dashboard',
    label: 'Parental Dashboard',
    icon: BarChart,
  },
  {
    href: '/settings',
    label: 'Settings',
    icon: Settings,
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        if (
          pathname !== '/login' &&
          pathname !== '/onboarding' &&
          pathname !== '/assessment'
        ) {
          router.push('/login');
        }
      }
    });
    return () => unsubscribe();
  }, [pathname, router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      router.push('/login');
    } catch (error: any) {
      toast({
        title: 'Logout Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const displayName = user?.displayName || 'Student';
  const fallback = displayName.charAt(0).toUpperCase();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-2">
              <Logo />
              <span className="text-xl font-semibold">FocusFlow</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label, side: 'right' }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center justify-between p-2">
              <Link href="/settings" className="flex-1">
                <div className="flex items-center gap-2">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={user?.photoURL || 'https://placehold.co/100x100.png'}
                      alt="@student"
                      data-ai-hint="student avatar"
                    />
                    <AvatarFallback>{fallback}</AvatarFallback>
                  </Avatar>
                  <div className="group-data-[collapsible=icon]:hidden">
                    <p className="font-semibold">{displayName}</p>
                    <p className="text-xs text-muted-foreground">Student</p>
                  </div>
                </div>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="group-data-[collapsible=expanded]:flex"
              >
                <LogOut />
                <span className="sr-only">Log Out</span>
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>
        <div className="flex-1">
          <div className="p-4 sm:p-6 md:p-8">{children}</div>
        </div>
      </div>
    </SidebarProvider>
  );
}
