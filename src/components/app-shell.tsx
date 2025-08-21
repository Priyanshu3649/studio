
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  BotMessageSquare,
  Users,
  BarChart,
  Settings,
  Briefcase,
  Network,
} from 'lucide-react';
import { Logo } from './logo';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useEffect, useState } from 'react';
import React from 'react';
import { useRouter } from 'next/navigation';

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
  {
    href: '/architecture',
    label: 'Architecture',
    icon: Network,
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        // Redirect if on a protected page and not logged in
        if (pathname !== '/login' && pathname !== '/onboarding' && pathname !== '/assessment') {
           // router.push('/login');
        }
      }
    });
    return () => unsubscribe();
  }, [pathname, router]);


  const displayName = user?.displayName || 'Student';
  const fallback = displayName.charAt(0).toUpperCase();

  const childrenWithProps = React.Children.map(children, child => {
    // This check is important to make sure we are not trying to clone a text node or something similar
    if (React.isValidElement(child) && typeof child.type !== 'string') {
        // Here we are casting the props to include our user prop
        return React.cloneElement(child as React.ReactElement<{ user: User | null }>, { user });
    }
    return child;
  });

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
             <Link href="/settings" className="w-full">
                <div className="flex items-center gap-2 p-2 w-full">
                <Avatar className="h-10 w-10">
                    <AvatarImage
                    src={user?.photoURL || "https://placehold.co/100x100.png"}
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
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="p-4 sm:p-6 md:p-8">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
