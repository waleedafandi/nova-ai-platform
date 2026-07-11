'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Send,
  Square,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Pencil,
  Paperclip,
  ImagePlus,
  ChevronDown,
  Code,
  MessageSquare,
  Lightbulb,
  BookOpen,
  Zap,
  Check,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { formatDistanceToNow } from 'date-fns';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useAppStore } from '@/lib/store';
import { CHAT_SUGGESTIONS, AI_MODELS } from '@/constants';
import type { Message } from '@/types';

// ─── Animation Variants ───────────────────────────────────────────────

const messageVariants = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.2 } },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const dotBounce = {
  animate: (i: number) => ({
    y: [0, -8, 0],
    transition: { duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' },
  }),
};

const suggestionCardVariants = {
  initial: { opacity: 0, y: 16 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: 'easeOut' },
  }),
};

const glowPulse = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(108, 99, 255, 0.15)',
      '0 0 40px rgba(108, 99, 255, 0.3)',
      '0 0 60px rgba(0, 229, 255, 0.15)',
      '0 0 20px rgba(108, 99, 255, 0.15)',
    ],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};

// ─── Suggestion Icon Map ──────────────────────────────────────────────

const SUGGESTION_ICONS = [Lightbulb, Code, MessageSquare, BookOpen];

// ─── Code Block Component ─────────────────────────────────────────────

function CodeBlock({
  language,
  children,
}: {
  language: string;
  children: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [children]);

  return (
    <div className="group relative my-4 rounded-xl overflow-hidden border border-white/[0.06]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#161b22] border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="ml-2 text-xs text-zinc-400 font-mono uppercase tracking-wider">
            {language || 'code'}
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </motion.button>
      </div>
      {/* Code */}
      <div className="overflow-x-auto">
        <SyntaxHighlighter
          language={language || 'text'}
          style={oneDark}
          customStyle={{
            background: '#0d1117',
            margin: 0,
            padding: '1rem 1.25rem',
            fontSize: '0.8125rem',
            lineHeight: '1.6',
          }}
          showLineNumbers
          lineNumberStyle={{
            color: '#484f58',
            minWidth: '2.5em',
            paddingRight: '1em',
            userSelect: 'none',
          }}
          wrapLongLines
        >
          {children}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

// ─── Markdown Renderer Component ──────────────────────────────────────

function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="prose-nova">
      <ReactMarkdown
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match && !String(children).includes('\n');
            if (isInline) {
              return (
                <code
                  className="px-1.5 py-0.5 rounded-md bg-white/[0.06] text-[#00E5FF] text-[0.85em] font-mono border border-white/[0.06]"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <CodeBlock language={match ? match[1] : ''}>
                {String(children).replace(/\n$/, '')}
              </CodeBlock>
            );
          },
          table({ children }) {
            return (
              <div className="my-4 overflow-x-auto rounded-lg border border-white/[0.06]">
                <table className="w-full text-sm">{children}</table>
              </div>
            );
          },
          thead({ children }) {
            return <thead className="bg-white/[0.04] border-b border-white/[0.08]">{children}</thead>;
          },
          th({ children }) {
            return (
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                {children}
              </th>
            );
          },
          td({ children }) {
            return <td className="px-4 py-2.5 text-zinc-300 border-b border-white/[0.04]">{children}</td>;
          },
          tr({ children, ...props }) {
            return (
              <tr className="hover:bg-white/[0.02] transition-colors" {...props}>
                {children}
              </tr>
            );
          },
          h1({ children }) {
            return <h1 className="text-2xl font-bold text-white mt-6 mb-3">{children}</h1>;
          },
          h2({ children }) {
            return <h2 className="text-xl font-bold text-white mt-5 mb-2.5">{children}</h2>;
          },
          h3({ children }) {
            return <h3 className="text-lg font-semibold text-white mt-4 mb-2">{children}</h3>;
          },
          p({ children }) {
            return <p className="mb-3 leading-7 text-[0.9375rem] text-zinc-200">{children}</p>;
          },
          ul({ children }) {
            return <ul className="mb-3 space-y-1.5 ml-1.5">{children}</ul>;
          },
          ol({ children }) {
            return <ol className="mb-3 space-y-1.5 ml-1.5 list-decimal">{children}</ol>;
          },
          li({ children }) {
            return (
              <li className="flex items-start gap-2 text-[0.9375rem] text-zinc-200 leading-7">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                <span>{children}</span>
              </li>
            );
          },
          strong({ children }) {
            return <strong className="font-semibold text-white">{children}</strong>;
          },
          em({ children }) {
            return <em className="italic text-zinc-300">{children}</em>;
          },
          a({ href, children }) {
            return (
              <a
                href={href}
                className="text-[#00E5FF] hover:text-[#00E5FF]/80 underline underline-offset-2 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {children}
              </a>
            );
          },
          blockquote({ children }) {
            return (
              <blockquote className="border-l-2 border-primary/40 pl-4 my-3 italic text-zinc-400">
                {children}
              </blockquote>
            );
          },
          hr() {
            return <hr className="my-6 border-white/[0.06]" />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

// ─── User Message Component ───────────────────────────────────────────

function UserMessage({
  message,
  onCopy,
  onEdit,
  onRetry,
}: {
  message: Message;
  onCopy: () => void;
  onEdit: () => void;
  onRetry: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    onCopy();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      variants={messageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex justify-end group mb-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-end gap-3 max-w-[800px]">
        {/* Action buttons - left of message */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-0.5 pb-1"
            >
              <TooltipProvider delayDuration={300}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={onEdit}
                      className="p-1.5 rounded-lg glass-hover text-zinc-400 hover:text-white transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </motion.button>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="text-xs">Edit</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleCopy}
                      className="p-1.5 rounded-lg glass-hover text-zinc-400 hover:text-white transition-colors"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </motion.button>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="text-xs">Copy</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={onRetry}
                      className="p-1.5 rounded-lg glass-hover text-zinc-400 hover:text-white transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </motion.button>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="text-xs">Retry</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message bubble */}
        <div className="flex flex-col items-end">
          <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] rounded-2xl rounded-tr-sm px-5 py-3.5 shadow-lg shadow-black/10">
            <p className="text-[0.9375rem] leading-7 text-zinc-100 whitespace-pre-wrap">
              {message.content}
            </p>
          </div>
          <div className="flex items-center gap-2 mt-1.5 mr-1">
            {message.isEdited && (
              <span className="text-[10px] text-zinc-500 italic">edited</span>
            )}
            <span className="text-[11px] text-zinc-500">
              {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
            </span>
          </div>
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
          <span className="text-xs font-semibold text-primary">U</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Assistant Message Component ──────────────────────────────────────

function AssistantMessage({
  message,
  onLike,
  onDislike,
  onRegenerate,
}: {
  message: Message;
  onLike: () => void;
  onDislike: () => void;
  onRegenerate: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      variants={messageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex justify-start mb-4"
    >
      <div className="flex items-start gap-3 max-w-[800px] w-full">
        {/* AI Icon */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 border border-primary/20 flex items-center justify-center shrink-0 mt-1">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 border-l-2 border-primary/20 pl-4">
          <div className="text-[0.9375rem] text-zinc-200 leading-relaxed">
            <MarkdownRenderer content={message.content} />
          </div>

          {/* Action bar */}
          <div className="flex items-center gap-0.5 mt-2 -ml-4 pl-4">
            <TooltipProvider delayDuration={300}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCopy}
                    className="p-1.5 rounded-lg glass-hover text-zinc-500 hover:text-zinc-200 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">Copy</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onLike}
                    className={`p-1.5 rounded-lg glass-hover transition-colors ${
                      message.isLiked ? 'text-primary' : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" fill={message.isLiked ? 'currentColor' : 'none'} />
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">Good response</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onDislike}
                    className={`p-1.5 rounded-lg glass-hover transition-colors ${
                      message.isDisliked ? 'text-destructive' : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    <ThumbsDown className="w-3.5 h-3.5" fill={message.isDisliked ? 'currentColor' : 'none'} />
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">Bad response</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onRegenerate}
                    className="p-1.5 rounded-lg glass-hover text-zinc-500 hover:text-zinc-200 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">Regenerate</TooltipContent>
              </Tooltip>
            </TooltipProvider>

            {/* Timestamp & Tokens */}
            <span className="ml-auto text-[11px] text-zinc-600">
              {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
              {message.tokens && (
                <span className="ml-2 text-zinc-600">· {message.tokens} tokens</span>
              )}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Typing Indicator Component ───────────────────────────────────────

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex justify-start mb-4"
    >
      <div className="flex items-start gap-3">
        {/* AI Icon */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 border border-primary/20 flex items-center justify-center shrink-0 mt-1">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>

        <div className="border-l-2 border-primary/20 pl-4 py-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={dotBounce}
                  animate="animate"
                  className="w-2 h-2 rounded-full bg-primary/70"
                />
              ))}
            </div>
            <span className="text-sm text-zinc-400">
              Nova is thinking<span className="typing-cursor" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Empty State Component ────────────────────────────────────────────

function EmptyState({ onSuggestionClick }: { onSuggestionClick: (text: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex-1 flex flex-col items-center justify-center px-4"
    >
      {/* Animated icon */}
      <motion.div
        variants={glowPulse}
        animate="animate"
        className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20 flex items-center justify-center mb-8"
      >
        <Sparkles className="w-10 h-10 text-primary" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-2xl font-semibold text-white mb-2"
      >
        Start a conversation
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-sm text-zinc-500 mb-8"
      >
        Ask me anything or try a suggestion below
      </motion.p>

      {/* Suggestion chips */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full"
      >
        {CHAT_SUGGESTIONS.map((suggestion, i) => (
          <motion.button
            key={i}
            custom={i}
            variants={suggestionCardVariants}
            initial="initial"
            animate="animate"
            whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(108, 99, 255, 0.1)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSuggestionClick(suggestion)}
            className="glass rounded-xl px-4 py-3.5 text-left text-sm text-zinc-300 hover:text-white transition-colors group"
          >
            <div className="flex items-center gap-3">
              {React.createElement(SUGGESTION_ICONS[i % SUGGESTION_ICONS.length], {
                className: 'w-4 h-4 text-primary/60 group-hover:text-primary transition-colors shrink-0',
              })}
              <span className="leading-snug">{suggestion}</span>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}

// ─── Chat Input Component ─────────────────────────────────────────────

function ChatInput({
  onSend,
  onStop,
  isStreaming,
  selectedModel,
  onModelChange,
}: {
  onSend: (text: string) => void;
  onStop: () => void;
  isStreaming: boolean;
  selectedModel: string;
  onModelChange: (model: string) => void;
}) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const hasText = input.trim().length > 0;

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = 'auto';
    const maxHeight = 6 * 24; // 6 rows * line height
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
  }, [input]);

  const handleSend = useCallback(() => {
    if (!hasText || isStreaming) return;
    onSend(input.trim());
    setInput('');
    // Reset height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }, [hasText, isStreaming, input, onSend]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const currentModel = AI_MODELS.find((m) => m.id === selectedModel) || AI_MODELS[0];

  return (
    <div className="border-t border-white/[0.06] bg-background/80 backdrop-blur-xl px-4 md:px-8 lg:px-16 py-4">
      <div className="max-w-[800px] mx-auto">
        {/* Input container */}
        <div
          className={`glass rounded-2xl border transition-colors ${
            hasText
              ? 'border-primary/30 shadow-[0_0_20px_rgba(108,99,255,0.08)]'
              : 'border-white/[0.06]'
          }`}
        >
          <div className="flex items-end gap-2 p-3">
            {/* Left: Attachment buttons */}
            <div className="flex items-center gap-1 pb-0.5">
              <TooltipProvider delayDuration={300}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-xl text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04] transition-colors"
                    >
                      <Paperclip className="w-4.5 h-4.5" />
                    </motion.button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-xs">Attach file</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-xl text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04] transition-colors"
                    >
                      <ImagePlus className="w-4.5 h-4.5" />
                    </motion.button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-xs">Upload image</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            {/* Textarea */}
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Nova AI..."
              rows={1}
              className="flex-1 resize-none bg-transparent text-[0.9375rem] text-white placeholder:text-zinc-500 leading-7 py-1.5 focus:outline-none max-h-[144px] scrollbar-thin"
            />

            {/* Right: Model selector + Send/Stop */}
            <div className="flex items-center gap-2 pb-0.5">
              {/* Model selector */}
              <Popover>
                <PopoverTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors text-xs"
                  >
                    <span>{currentModel.icon}</span>
                    <span className="hidden sm:inline max-w-[80px] truncate">{currentModel.name}</span>
                    <ChevronDown className="w-3 h-3" />
                  </motion.button>
                </PopoverTrigger>
                <PopoverContent
                  side="top"
                  align="end"
                  className="w-56 p-2 glass border-white/[0.08] bg-[#0f0f12] rounded-xl"
                >
                  <div className="space-y-0.5">
                    {AI_MODELS.map((model) => (
                      <motion.button
                        key={model.id}
                        whileHover={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onModelChange(model.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                          selectedModel === model.id
                            ? 'bg-primary/10 text-white'
                            : 'text-zinc-300'
                        }`}
                      >
                        <span className="text-base">{model.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{model.name}</div>
                          <div className="text-[11px] text-zinc-500 truncate">{model.description}</div>
                        </div>
                        {selectedModel === model.id && (
                          <Check className="w-4 h-4 text-primary shrink-0" />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>

              {/* Send / Stop button */}
              {isStreaming ? (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="icon"
                    onClick={onStop}
                    className="w-9 h-9 rounded-xl bg-destructive hover:bg-destructive/90 text-white"
                  >
                    <Square className="w-4 h-4" fill="currentColor" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="icon"
                    onClick={handleSend}
                    disabled={!hasText}
                    className={`w-9 h-9 rounded-xl transition-all ${
                      hasText
                        ? 'bg-primary hover:bg-primary/90 text-white shadow-[0_0_16px_rgba(108,99,255,0.3)]'
                        : 'bg-white/[0.04] text-zinc-500 hover:bg-white/[0.06]'
                    }`}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-[11px] text-zinc-600 mt-2.5 px-4">
          Nova AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
}

// ─── Chat Page ────────────────────────────────────────────────────────

export function ChatPage() {
  const {
    conversations,
    activeConversationId,
    chatStatus,
    addMessage,
    updateMessage,
    setChatStatus,
    addConversation,
    setActiveConversation,
  } = useAppStore();

  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedModel, setSelectedModel] = useState('nova-pro');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConversationId) || null,
    [conversations, activeConversationId]
  );

  const messages = activeConversation?.messages || [];

  // Auto-scroll to bottom on new messages or streaming
  useEffect(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
      }
    }
  }, [messages.length, chatStatus]);

  // Simulate AI response (placeholder for real API)
  const simulateAIResponse = useCallback(
    (userMessage: string) => {
      setChatStatus('streaming');

      // Simulate streaming delay
      setTimeout(() => {
        if (!activeConversationId) return;

        const aiResponse = `Great question! Here's what I can tell you about "${userMessage.slice(0, 50)}...":\n\n## Overview\n\nThis is a thoughtful response from Nova AI. In a production environment, this would be connected to the actual AI backend.\n\n### Key Points\n\n- First, let's understand the core concept\n- Then we can explore the implementation details\n- Finally, we'll look at best practices and examples\n\nHere's a quick example:\n\n\`\`\`typescript\nconst greeting = "Hello from Nova AI!";\nconsole.log(greeting);\n\nasync function processQuery(query: string) {\n  const response = await ai.generate(query);\n  return response.text;\n}\n\`\`\`\n\n### Summary\n\n| Aspect | Details |\n|--------|--------|\n| **Speed** | Fast response times |\n| **Accuracy** | High precision |\n| **Context** | Full conversation awareness |\n\nFeel free to ask follow-up questions!`;

        const aiMessage: Message = {
          id: `msg-ai-${Date.now()}`,
          role: 'assistant',
          content: aiResponse,
          timestamp: new Date(),
          model: selectedModel,
          tokens: Math.floor(Math.random() * 200) + 150,
        };

        addMessage(activeConversationId, aiMessage);
        setChatStatus('idle');
      }, 2000 + Math.random() * 1500);
    },
    [activeConversationId, addMessage, selectedModel, setChatStatus]
  );

  const handleSend = useCallback(
    (text: string) => {
      if (!activeConversationId) return;

      const userMessage: Message = {
        id: `msg-user-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: new Date(),
        model: selectedModel,
      };

      addMessage(activeConversationId, userMessage);
      simulateAIResponse(text);
    },
    [activeConversationId, addMessage, simulateAIResponse, selectedModel]
  );

  const handleSuggestionClick = useCallback(
    (text: string) => {
      handleSend(text);
    },
    [handleSend]
  );

  const handleStop = useCallback(() => {
    setChatStatus('idle');
  }, [setChatStatus]);

  const handleLike = useCallback(
    (messageId: string) => {
      if (!activeConversationId) return;
      updateMessage(activeConversationId, messageId, {
        isLiked: true,
        isDisliked: false,
      });
    },
    [activeConversationId, updateMessage]
  );

  const handleDislike = useCallback(
    (messageId: string) => {
      if (!activeConversationId) return;
      updateMessage(activeConversationId, messageId, {
        isDisliked: true,
        isLiked: false,
      });
    },
    [activeConversationId, updateMessage]
  );

  const handleRegenerate = useCallback(
    (messageId: string) => {
      if (!activeConversationId) return;
      // Simulate regeneration
      setChatStatus('streaming');
      setTimeout(() => {
        const regeneratedContent = `Here's a refined response. I've reconsidered the approach and provided more detailed analysis.\n\n### Updated Analysis\n\nThe key insight here is that we need to consider multiple perspectives:\n\n1. **Performance** - Optimize for speed and efficiency\n2. **Reliability** - Ensure consistent behavior\n3. **Scalability** - Design for future growth\n\n\`\`\`python\ndef optimized_solution(data):\n    """An improved approach with better time complexity."""\n    result = []\n    for item in data:\n        if item.is_valid():\n            result.append(process(item))\n    return sorted(result, key=lambda x: x.priority)\n\`\`\`\n\nThis approach reduces the time complexity from O(n²) to O(n log n).`;

        updateMessage(activeConversationId, messageId, {
          content: regeneratedContent,
          timestamp: new Date(),
        });
        setChatStatus('idle');
      }, 1800);
    },
    [activeConversationId, updateMessage, setChatStatus]
  );

  const handleCopy = useCallback((messageId: string) => {
    setCopiedId(messageId);
    setTimeout(() => setCopiedId(null), 2000);
  }, []);

  const handleEdit = useCallback((messageId: string) => {
    // Placeholder for edit functionality
    console.log('Edit message:', messageId);
  }, []);

  const handleRetry = useCallback(
    (messageId: string) => {
      if (!activeConversationId) return;
      const conv = conversations.find((c) => c.id === activeConversationId);
      if (!conv) return;
      const msg = conv.messages.find((m) => m.id === messageId);
      if (msg) {
        simulateAIResponse(msg.content);
      }
    },
    [activeConversationId, conversations, simulateAIResponse]
  );

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Messages Area */}
      {messages.length === 0 && !activeConversation ? (
        <EmptyState onSuggestionClick={handleSuggestionClick} />
      ) : (
        <ScrollArea ref={scrollRef} className="flex-1">
          <div className="px-4 md:px-8 lg:px-16 py-6">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="max-w-[800px] mx-auto space-y-1"
            >
              {messages.length === 0 && activeConversation && (
                <EmptyState onSuggestionClick={handleSuggestionClick} />
              )}

              <AnimatePresence mode="popLayout">
                {messages.map((message) =>
                  message.role === 'user' ? (
                    <UserMessage
                      key={message.id}
                      message={message}
                      onCopy={() => handleCopy(message.id)}
                      onEdit={() => handleEdit(message.id)}
                      onRetry={() => handleRetry(message.id)}
                    />
                  ) : (
                    <AssistantMessage
                      key={message.id}
                      message={message}
                      onLike={() => handleLike(message.id)}
                      onDislike={() => handleDislike(message.id)}
                      onRegenerate={() => handleRegenerate(message.id)}
                    />
                  )
                )}
              </AnimatePresence>

              {/* Streaming indicator */}
              <AnimatePresence>
                {chatStatus === 'streaming' && <TypingIndicator />}
              </AnimatePresence>

              {/* Bottom spacer */}
              <div className="h-4" />
            </motion.div>
          </div>
        </ScrollArea>
      )}

      {/* Input Area */}
      <ChatInput
        onSend={handleSend}
        onStop={handleStop}
        isStreaming={chatStatus === 'streaming'}
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
      />
    </div>
  );
}

// ─── New Chat Page ────────────────────────────────────────────────────

export function NewChatPage() {
  const { navigate, addConversation, addMessage, setActiveConversation, setChatStatus } =
    useAppStore();

  const suggestions = CHAT_SUGGESTIONS.slice(0, 4);

  const handleSuggestionClick = (text: string) => {
      const convId = `conv-${Date.now()}`;

      // Create new conversation
      addConversation({
        id: convId,
        title: text.slice(0, 50) + (text.length > 50 ? '...' : ''),
        messages: [],
        model: 'nova-pro',
        createdAt: new Date(),
        updatedAt: new Date(),
        isPinned: false,
        isFavorite: false,
        isArchived: false,
        isDeleted: false,
      });

      // Add user message
      const userMessage: Message = {
        id: `msg-user-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: new Date(),
        model: 'nova-pro',
      };
      addMessage(convId, userMessage);

      // Set active and navigate
      setActiveConversation(convId);
      navigate('chat');

      // Simulate AI response
      setChatStatus('streaming');
      setTimeout(() => {
        const aiResponse = `Interesting question about "${text.slice(0, 40)}..."!\n\nLet me provide a comprehensive response:\n\n## Key Insights\n\nBased on my analysis, here are the main points to consider:\n\n1. **Understanding the Fundamentals** - It's important to start with the basics and build a strong foundation.\n\n2. **Practical Application** - Theory alone isn't enough; hands-on experience is crucial.\n\n3. **Continuous Learning** - The field is constantly evolving, so staying updated is key.\n\nHere's an example to illustrate:\n\n\`\`\`javascript\n// A practical example\nconst approach = {\n  method: "iterative",\n  complexity: "O(n)",\n  reliability: "high"\n};\n\nconsole.log("Recommended:", approach.method);\n\`\`\`\n\n### Summary\n\n| Factor | Importance | Status |\n|--------|-----------|--------|\n| Research | High | ✅ Complete |\n| Planning | Medium | 🔄 In Progress |\n| Execution | Critical | ⏳ Pending |\n\nWould you like me to dive deeper into any of these areas?`;

        const aiMessage: Message = {
          id: `msg-ai-${Date.now()}`,
          role: 'assistant',
          content: aiResponse,
          timestamp: new Date(),
          model: 'nova-pro',
          tokens: Math.floor(Math.random() * 200) + 200,
        };
        addMessage(convId, aiMessage);
        setChatStatus('idle');
      }, 2500);
  };


  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background subtle grid */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(108,99,255,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-2xl w-full">
        {/* Logo with animated glow */}
        <motion.div
          variants={glowPulse}
          animate="animate"
          className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 border border-primary/20 flex items-center justify-center mb-8"
        >
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-10 h-10 text-primary" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-4xl sm:text-5xl font-bold mb-3"
        >
          <span className="gradient-text">Nova AI</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-lg text-zinc-400 mb-12"
        >
          How can I help you today?
        </motion.p>

        {/* Suggestion cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {suggestions.map((suggestion, i) => {
            const Icon = SUGGESTION_ICONS[i % SUGGESTION_ICONS.length];
            return (
              <motion.button
                key={i}
                custom={i}
                variants={suggestionCardVariants}
                initial="initial"
                animate="animate"
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 0 30px rgba(108, 99, 255, 0.12)',
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSuggestionClick(suggestion)}
                className="glass rounded-2xl p-5 text-left group transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                    <Icon className="w-5 h-5 text-primary/70 group-hover:text-primary transition-colors" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-zinc-300 group-hover:text-white transition-colors leading-relaxed">
                      {suggestion}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2 text-xs text-zinc-500 group-hover:text-zinc-400 transition-colors">
                      <Zap className="w-3 h-3" />
                      <span>Start chat</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}