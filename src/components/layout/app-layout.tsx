'use client';

import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { MainNav } from '@/components/layout/main-nav';
import { Separator } from '@/components/ui/separator';
import { Logo } from '@/components/icons';
import { Home, User, Settings } from 'lucide-react';
import Link from 'next/link';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Do not show sidebar on homepage
  if (pathname === '/') {
    return <>{children}</>;
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="shrink-0" asChild>
              <Link href="/">
                <Logo className="w-5 h-5 text-primary" />
              </Link>
            </Button>
            <h2 className="text-lg font-headline font-semibold text-primary-foreground group-data-[collapsible=icon]:hidden">
              ChemExplainer
            </h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <MainNav />
        </SidebarContent>
        <SidebarFooter className="group-data-[collapsible=icon]:hidden">
          <Separator className="mb-2" />
          <div className="flex flex-col gap-2">
            <Button variant="ghost" className="justify-start gap-2">
              <User size={16} />
              <span>Account</span>
            </Button>
            <Button variant="ghost" className="justify-start gap-2">
              <Settings size={16} />
              <span>Settings</span>
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6 md:hidden">
          <SidebarTrigger />
          <h1 className="text-lg font-semibold font-headline">ChemExplainer</h1>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </SidebarProvider>
  );
}
