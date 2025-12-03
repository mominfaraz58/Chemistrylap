'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { Atom, FlaskConical, TestTube, Microscope, Layers, Home, MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function MainNav() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton href="/" isActive={pathname === '/'} tooltip="Home">
          <Home />
          <span>Home</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton href="/elements" isActive={isActive('/elements')} tooltip="Elements">
          <Atom />
          <span>Elements</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
        <SidebarMenuItem>
        <SidebarMenuButton href="/chatbot" isActive={isActive('/chatbot')} tooltip="Chatbot">
          <MessageCircle />
          <span>Chatbot</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton href="/reactions" isActive={isActive('/reactions')} tooltip="Reactions">
          <FlaskConical />
          <span>Reactions</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton href="/experiments" isActive={isActive('/experiments')} tooltip="Experiments">
          <TestTube />
          <span>Experiments</span>
        </SidebarMenuButton>
      </SidebarMenuItem>

      <SidebarGroup>
        <SidebarGroupLabel className="flex items-center gap-2">
          <Layers />
          Special Topics
        </SidebarGroupLabel>
        <SidebarMenuItem>
          <SidebarMenuButton href="/topics/nuclear-devices" isActive={isActive('/topics/nuclear-devices')}>
            <Microscope />
            <span>Nuclear Devices</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton href="/topics/tesla-earthquake-machine" isActive={isActive('/topics/tesla-earthquake-machine')}>
            <Microscope />
            <span>Tesla's Device</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarGroup>
    </SidebarMenu>
  );
}
