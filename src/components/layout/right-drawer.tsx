'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
import { AI_MODELS, SAMPLE_USER, KEYBOARD_SHORTCUTS } from '@/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  X, Sparkles, SlidersHorizontal, Keyboard, Info,
} from 'lucide-react';
import { SAMPLE_CONVERSATIONS } from '@/constants';

export function RightDrawer() {
  const { rightDrawerOpen, setRightDrawerOpen } = useAppStore();

  return (
    <AnimatePresence>
      {rightDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRightDrawerOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-80 border-l border-glass-border bg-background/95 backdrop-blur-xl z-50 hidden lg:flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-glass-border">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-semibold">Chat Settings</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setRightDrawerOpen(false)}
                className="h-8 w-8 rounded-lg hover:bg-white/[0.06]"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-6">
                {/* Model Selection */}
                <div className="space-y-3">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Model
                  </Label>
                  <div className="space-y-2">
                    {AI_MODELS.map((model) => (
                      <motion.button
                        key={model.id}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className={cn(
                          'w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200',
                          'border border-transparent',
                          model.id === SAMPLE_USER.preferences.aiModel
                            ? 'bg-primary/10 border-primary/20'
                            : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.06]'
                        )}
                      >
                        <span className="text-xl">{model.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium">{model.name}</p>
                            {model.isPremium && (
                              <Badge variant="secondary" className="h-4 px-1.5 text-[10px] bg-primary/10 text-primary border-0">
                                PRO
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{model.description}</p>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                <Separator className="bg-glass-border" />

                {/* Temperature */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Temperature
                    </Label>
                    <span className="text-xs font-mono text-primary">{SAMPLE_USER.preferences.temperature}</span>
                  </div>
                  <Slider
                    defaultValue={[SAMPLE_USER.preferences.temperature]}
                    max={2}
                    step={0.1}
                    className="w-full"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    Higher values produce more creative responses
                  </p>
                </div>

                <Separator className="bg-glass-border" />

                {/* Max Tokens */}
                <div className="space-y-3">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Max Tokens
                  </Label>
                  <Select defaultValue="4096">
                    <SelectTrigger className="bg-white/[0.04] border-glass-border rounded-xl h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass border-glass-border rounded-xl">
                      <SelectItem value="1024">1,024 tokens</SelectItem>
                      <SelectItem value="2048">2,048 tokens</SelectItem>
                      <SelectItem value="4096">4,096 tokens</SelectItem>
                      <SelectItem value="8192">8,192 tokens</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator className="bg-glass-border" />

                {/* Response Style */}
                <div className="space-y-3">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Response Style
                  </Label>
                  <div className="grid grid-cols-3 gap-2">
                    {['concise', 'balanced', 'detailed'].map((style) => (
                      <motion.button
                        key={style}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={cn(
                          'p-2.5 rounded-xl text-xs font-medium text-center transition-all capitalize',
                          style === SAMPLE_USER.preferences.responseStyle
                            ? 'bg-primary/10 text-primary border border-primary/20'
                            : 'bg-white/[0.03] text-muted-foreground border border-white/[0.06] hover:bg-white/[0.06]'
                        )}
                      >
                        {style}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <Separator className="bg-glass-border" />

                {/* Toggles */}
                <div className="space-y-4">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Options
                  </Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Stream responses</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Show timestamps</span>
                      <Switch defaultChecked={SAMPLE_USER.preferences.showTimestamps} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Send with Enter</span>
                      <Switch defaultChecked={SAMPLE_USER.preferences.sendWithEnter} />
                    </div>
                  </div>
                </div>

                <Separator className="bg-glass-border" />

                {/* Context Info */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Info className="h-3.5 w-3.5 text-muted-foreground" />
                    <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Conversation Info
                    </Label>
                  </div>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Messages</span>
                      <span>{SAMPLE_CONVERSATIONS[0]?.messages.length || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Model</span>
                      <span className="text-foreground">Nova Pro</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tokens used</span>
                      <span>{SAMPLE_CONVERSATIONS[0]?.messages[1]?.tokens || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}