'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import {
  Search, Plus, Settings, User, Star, Archive, BookOpen,
  LayoutDashboard, Clock, CreditCard, Sparkles, ArrowRight,
  MessageSquare
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'new-chat', label: 'New Chat', icon: Plus, keywords: ['new', 'create', 'start', 'chat'] },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, keywords: ['home', 'overview', 'stats'] },
  { id: 'chat-history', label: 'Chat History', icon: Clock, keywords: ['history', 'conversations', 'past'] },
  { id: 'prompt-library', label: 'Prompt Library', icon: BookOpen, keywords: ['prompts', 'templates', 'library'] },
  { id: 'favorites', label: 'Favorites', icon: Star, keywords: ['saved', 'starred', 'bookmarks'] },
  { id: 'archived', label: 'Archived', icon: Archive, keywords: ['archive', 'old', 'deleted'] },
  { id: 'settings', label: 'Settings', icon: Settings, keywords: ['preferences', 'config', 'options'] },
  { id: 'profile', label: 'Profile', icon: User, keywords: ['account', 'me', 'personal'] },
  { id: 'billing', label: 'Billing', icon: CreditCard, keywords: ['subscription', 'plan', 'payment', 'upgrade'] },
];

export function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen, navigate, isAuthenticated } = useAppStore();
  const [query, setQuery] = useState('');
  const selectedIndexRef = useRef(0);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = NAV_ITEMS.filter((item) => {
    const q = query.toLowerCase();
    return (
      item.label.toLowerCase().includes(q) ||
      item.keywords.some((k) => k.includes(q))
    );
  });

  const handleSelect = useCallback((id: string) => {
    if (!isAuthenticated && !['landing', 'login', 'register'].includes(id)) {
      navigate('login');
    } else {
      navigate(id as Parameters<typeof navigate>[0]);
    }
    setCommandPaletteOpen(false);
    setQuery('');
  }, [navigate, setCommandPaletteOpen, isAuthenticated]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
        if (commandPaletteOpen) {
          setQuery('');
          selectedIndexRef.current = 0;
          setSelectedIndex(0);
        }
      }
      if (commandPaletteOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = Math.min(selectedIndexRef.current + 1, items.length - 1);
          selectedIndexRef.current = next;
          setSelectedIndex(next);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = Math.max(selectedIndexRef.current - 1, 0);
          selectedIndexRef.current = prev;
          setSelectedIndex(prev);
        } else if (e.key === 'Enter' && items[selectedIndexRef.current]) {
          e.preventDefault();
          handleSelect(items[selectedIndexRef.current].id);
        } else if (e.key === 'Escape') {
          setCommandPaletteOpen(false);
          setQuery('');
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, items, handleSelect, setCommandPaletteOpen]);

  const handleInputChange = (value: string) => {
    setQuery(value);
    selectedIndexRef.current = 0;
    setSelectedIndex(0);
  };

  return (
    <Dialog open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen}>
      <DialogContent className="p-0 gap-0 max-w-lg bg-background/95 backdrop-blur-xl border-glass-border rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center px-4 border-b border-glass-border">
          <Search className="h-4 w-4 text-muted-foreground/50 shrink-0" />
          <Input
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Type a command or search..."
            className="border-0 bg-transparent focus-visible:ring-0 h-12 text-sm placeholder:text-muted-foreground/40"
          />
          <kbd className="pointer-events-none hidden sm:flex h-5 select-none items-center gap-0.5 rounded border border-glass-border bg-white/[0.04] px-1.5 font-mono text-[10px] font-medium text-muted-foreground/60">
            ESC
          </kbd>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-2">
          <AnimatePresence mode="wait">
            {items.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-0.5"
              >
                {items.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      onClick={() => handleSelect(item.id)}
                      onMouseEnter={() => {
                        selectedIndexRef.current = index;
                        setSelectedIndex(index);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 text-left ${
                        index === selectedIndex
                          ? 'bg-primary/10 text-foreground'
                          : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${index === selectedIndex ? 'text-primary' : ''}`} />
                      <span className="flex-1">{item.label}</span>
                      <ArrowRight className={`h-3 w-3 opacity-0 transition-opacity ${index === selectedIndex ? 'opacity-100' : ''}`} />
                    </motion.button>
                  );
                })}
              </motion.div>
            ) : query ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <MessageSquare className="h-8 w-8 text-muted-foreground/30 mb-3" />
                <p className="text-sm text-muted-foreground">No results found</p>
                <p className="text-xs text-muted-foreground/50 mt-1">Try a different search term</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-glass-border bg-white/[0.02]">
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground/50">
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] font-mono">↑↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] font-mono">↵</kbd>
              Select
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] font-mono">esc</kbd>
              Close
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/50">
            <Sparkles className="h-3 w-3 text-primary" />
            Nova AI
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}