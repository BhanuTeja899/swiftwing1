'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Package, Waypoints, Bot, LogIn } from 'lucide-react';
import { SwiftWingIcon } from '@/components/icons';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/order', label: 'Order', icon: Package },
  { href: '/fleet', label: 'Fleet', icon: Waypoints },
];

export function AppSidebar() {
  const pathname = usePathname();

  const mainRoutes = ['/', '/order', '/fleet'];
  const authRoutes = ['/login', '/register'];

  if (authRoutes.includes(pathname)) {
    return null;
  }

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <Button variant="ghost" size="icon" className="size-9" asChild>
          <Link href="/">
            <SwiftWingIcon className="size-6 text-primary" />
            <span className="sr-only">SwiftWing Delivery</span>
          </Link>
        </Button>
        <span className="font-semibold text-lg">SwiftWing</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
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
        <SidebarMenu>
          <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip="Login">
                <Link href="/login">
                  <LogIn />
                  <span>Login</span>
                </Link>
              </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center justify-center p-2 md:hidden">
            <SidebarTrigger>
                <span className="sr-only">Toggle Sidebar</span>
            </SidebarTrigger>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
