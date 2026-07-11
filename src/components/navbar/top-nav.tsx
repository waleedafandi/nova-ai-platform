'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  Bell, Search, Settings, User, CreditCard, LogOut,
  Moon, Sun, Monitor, ChevronDown, Sparkles, Zap
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { AI_MODELS, SAMPLE_USER, SIDEBAR_ITEMS } from '@/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTheme } from 'next-themes';
import { useState } from 'react';

export function TopNav() {
  const {
    currentPage, navigate, toggleSidebar, rightDrawerOpen, toggleRightDrawer,
    notifications, unreadCount, user, logout, setCommandPaletteOpen,
  } = useAppStore();
  const { theme, setTheme } = useTheme();
  const [modelValue, setModelValue] = useState('nova-pro');

  const pageTitle: Record<string, string> = {
    'landing': '',
    'login': 'Sign In',
    'register': 'Create Account',
    'forgot-password': 'Reset Password',
    'verify-email': 'Verify Email',
    'dashboard': 'Dashboard',
    'new-chat': 'New Chat',
    'chat': 'Chat',
    'chat-history': 'Chat History',
    'prompt-library': 'Prompt Library',
    'favorites': 'Favorites',
    'archived': 'Archived',
    'profile': 'Profile',
    'settings': 'Settings',
    'billing': 'Billing',
    'notifications': 'Notifications',
    'not-found': 'Not Found',
  };

  const displayName = user?.name || SAMPLE_USER.name;
  const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase();

  const isAppPage = !['landing', 'login', 'register', 'forgot-password', 'verify-email', 'not-found'].includes(currentPage);

  if (!isAppPage) return null;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="h-14 flex items-center justify-between px-4 border-b border-glass-border bg-background/80 backdrop-blur-xl relative z-20"
    >
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06] lg:hidden"
        >
          <Zap className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h1 className="text-sm font-semibold hidden sm:block">
            {pageTitle[currentPage] || 'Nova AI'}
          </h1>
        </div>

        {/* Model Selector */}
        <div className="hidden sm:block ml-2">
          <Select value={modelValue} onValueChange={setModelValue}>
            <SelectTrigger className="h-8 w-[160px] bg-white/[0.04] border-glass-border rounded-lg text-xs gap-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass border-glass-border rounded-xl">
              {AI_MODELS.map((model) => (
                <SelectItem key={model.id} value={model.id} className="rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{model.icon}</span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium">{model.name}</span>
                        {model.isPremium && (
                          <Badge variant="secondary" className="h-4 px-1.5 text-[10px] bg-primary/10 text-primary border-0">
                            PRO
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-1">
        {/* Command Palette Trigger */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden md:flex h-8 px-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06] gap-2 text-xs"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="text-muted-foreground/50">Search...</span>
          <kbd className="pointer-events-none h-5 select-none items-center gap-1 rounded border border-glass-border bg-white/[0.04] px-1.5 font-mono text-[10px] font-medium text-muted-foreground/60">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCommandPaletteOpen(true)}
          className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06] md:hidden"
        >
          <Search className="h-4 w-4" />
        </Button>

        {/* Theme Toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06]">
              {theme === 'dark' ? <Moon className="h-4 w-4" /> : theme === 'light' ? <Sun className="h-4 w-4" /> : <Monitor className="h-4 w-4" />}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass border-glass-border rounded-xl w-36">
            <DropdownMenuItem onClick={() => setTheme('light')} className="rounded-lg text-xs">
              <Sun className="h-3.5 w-3.5 mr-2" /> Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme('dark')} className="rounded-lg text-xs">
              <Moon className="h-3.5 w-3.5 mr-2" /> Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme('system')} className="rounded-lg text-xs">
              <Monitor className="h-3.5 w-3.5 mr-2" /> System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('notifications')}
          className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06] relative"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold flex items-center justify-center text-destructive-foreground"
            >
              {unreadCount}
            </motion.span>
          )}
        </Button>

        {/* Settings Panel Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleRightDrawer}
          className={cn(
            'h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06]',
            rightDrawerOpen && 'bg-white/[0.08] text-foreground'
          )}
        >
          <Settings className="h-4 w-4" />
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-9 pl-2 pr-1 rounded-lg hover:bg-white/[0.06] gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="h-6 w-6 bg-primary/20 text-primary text-xs font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <ChevronDown className="h-3 w-3 text-muted-foreground hidden sm:block" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass border-glass-border rounded-xl w-48">
            <DropdownMenuLabel className="text-xs font-normal">
              <div className="flex flex-col space-y-1">
                <p className="font-medium text-sm">{displayName}</p>
                <p className="text-muted-foreground text-xs">{user?.email || SAMPLE_USER.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-glass-border" />
            <DropdownMenuItem onClick={() => navigate('profile')} className="rounded-lg text-xs cursor-pointer">
              <User className="h-3.5 w-3.5 mr-2" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate('settings')} className="rounded-lg text-xs cursor-pointer">
              <Settings className="h-3.5 w-3.5 mr-2" /> Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate('billing')} className="rounded-lg text-xs cursor-pointer">
              <CreditCard className="h-3.5 w-3.5 mr-2" /> Billing
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-glass-border" />
            <DropdownMenuItem onClick={logout} className="rounded-lg text-xs text-destructive cursor-pointer">
              <LogOut className="h-3.5 w-3.5 mr-2" /> Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.header>
  );
}