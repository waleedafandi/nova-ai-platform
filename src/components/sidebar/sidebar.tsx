'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  Plus, LayoutDashboard, Clock, BookOpen, Star, Archive,
  Settings, User, CreditCard, ChevronLeft, ChevronRight,
  Search, Pin, Trash2, MoreHorizontal, MessageSquare
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { SAMPLE_CONVERSATIONS } from '@/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import { useState, useMemo } from 'react';
import { formatDistanceToNow } from 'date-fns';

const iconMap: Record<string, React.ElementType> = {
  Plus, LayoutDashboard, Clock, BookOpen, Star, Archive,
  Settings, User, CreditCard, Pin, Trash2, MoreHorizontal,
};

function SidebarItem({
  id,
  label,
  iconName,
  isActive,
  onClick,
  collapsed,
}: {
  id: string;
  label: string;
  iconName: string;
  isActive: boolean;
  onClick: () => void;
  collapsed: boolean;
}) {
  const Icon = iconMap[iconName] || MessageSquare;
  const content = (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
        'hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        isActive
          ? 'bg-primary/10 text-primary glow-primary-sm'
          : 'text-muted-foreground hover:text-foreground'
      )}
    >
      <Icon className={cn('h-4 w-4 shrink-0', isActive && 'text-primary')} />
      {!collapsed && (
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          className="truncate"
        >
          {label}
        </motion.span>
      )}
    </button>
  );

  if (collapsed) {
    return (
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right" className="glass">
            {label}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return content;
}

function ConversationItem({
  conversation,
  isActive,
  onClick,
}: {
  conversation: typeof SAMPLE_CONVERSATIONS[0];
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <motion.button
          onClick={onClick}
          whileHover={{ x: 2 }}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group',
            'hover:bg-white/[0.06] focus-visible:outline-none',
            isActive
              ? 'bg-white/[0.08] text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <MessageSquare className="h-4 w-4 shrink-0 opacity-60" />
          <div className="flex-1 min-w-0 text-left">
            <p className="truncate text-sm">{conversation.title}</p>
            <p className="text-xs text-muted-foreground/60 truncate mt-0.5">
              {formatDistanceToNow(new Date(conversation.updatedAt), { addSuffix: true })}
            </p>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {conversation.isPinned && <Pin className="h-3 w-3 text-primary" />}
            {conversation.isFavorite && <Star className="h-3 w-3 text-warning" />}
          </div>
        </motion.button>
      </ContextMenuTrigger>
      <ContextMenuContent className="glass border-glass-border">
        <ContextMenuItem className="text-xs cursor-pointer">
          <Pin className="h-3.5 w-3.5 mr-2" /> Pin
        </ContextMenuItem>
        <ContextMenuItem className="text-xs cursor-pointer">
          <Star className="h-3.5 w-3.5 mr-2" /> Favorite
        </ContextMenuItem>
        <ContextMenuItem className="text-xs cursor-pointer">
          <Archive className="h-3.5 w-3.5 mr-2" /> Archive
        </ContextMenuItem>
        <ContextMenuItem className="text-xs text-destructive cursor-pointer">
          <Trash2 className="h-3.5 w-3.5 mr-2" /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export function Sidebar() {
  const {
    currentPage, navigate, sidebarCollapsed, toggleSidebarCollapse,
    activeConversationId, setActiveConversation,
  } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return SAMPLE_CONVERSATIONS.filter(c => !c.isArchived && !c.isDeleted);
    return SAMPLE_CONVERSATIONS.filter(
      c => !c.isArchived && !c.isDeleted && c.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const pinnedConversations = filteredConversations.filter(c => c.isPinned);
  const recentConversations = filteredConversations.filter(c => !c.isPinned);

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 64 : 280 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="h-screen flex flex-col border-r border-glass-border bg-sidebar relative z-30 shrink-0"
    >
      {/* New Chat Button */}
      <div className={cn('p-3', sidebarCollapsed && 'px-2')}>
        <Button
          onClick={() => navigate('new-chat')}
          className={cn(
            'w-full gap-2 rounded-xl font-medium transition-all duration-200',
            'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20',
            sidebarCollapsed ? 'h-10 w-10 p-0 justify-center' : 'h-10'
          )}
        >
          <Plus className="h-4 w-4" />
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden whitespace-nowrap"
              >
                New Chat
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </div>

      {/* Search */}
      <AnimatePresence>
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-3 pb-2"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/50" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 bg-white/[0.04] border-glass-border rounded-xl text-sm placeholder:text-muted-foreground/40 focus-visible:ring-primary/30"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Separator className="bg-glass-border mx-3" />

      {/* Navigation Items */}
      <ScrollArea className="flex-1 px-2 py-2">
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-1"
            >
              {pinnedConversations.length > 0 && (
                <div className="mb-2">
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/50">
                    Pinned
                  </p>
                  {pinnedConversations.map((conv) => (
                    <ConversationItem
                      key={conv.id}
                      conversation={conv}
                      isActive={activeConversationId === conv.id}
                      onClick={() => {
                        setActiveConversation(conv.id);
                        navigate('chat');
                      }}
                    />
                  ))}
                </div>
              )}

              <div className="space-y-0.5">
                {recentConversations.length > 0 && (
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/50">
                    Recent
                  </p>
                )}
                {recentConversations.map((conv) => (
                  <ConversationItem
                    key={conv.id}
                    conversation={conv}
                    isActive={activeConversationId === conv.id}
                    onClick={() => {
                      setActiveConversation(conv.id);
                      navigate('chat');
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </ScrollArea>

      {/* Bottom Navigation */}
      <div className="border-t border-glass-border p-2 space-y-0.5">
        {(
          [
            { id: 'settings', label: 'Settings', icon: 'Settings' },
            { id: 'profile', label: 'Profile', icon: 'User' },
            { id: 'billing', label: 'Billing', icon: 'CreditCard' },
          ] as const
        ).map((item) => (
          <SidebarItem
            key={item.id}
            id={item.id}
            label={item.label}
            iconName={item.icon}
            isActive={currentPage === item.id}
            onClick={() => navigate(item.id as Parameters<typeof navigate>[0])}
            collapsed={sidebarCollapsed}
          />
        ))}
      </div>

      {/* Collapse Toggle */}
      <div className="border-t border-glass-border p-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebarCollapse}
          className="w-full h-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06]"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>
    </motion.aside>
  );
}