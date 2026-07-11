'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  MessageCircle,
  Star,
  Flame,
  Plus,
  BookOpen,
  Settings,
  Search,
  Pin,
  Archive,
  Trash2,
  RotateCcw,
  Heart,
  Clock,
  ChevronRight,
  Sparkles,
  Hash,
  X,
  Eye,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import {
  SAMPLE_CONVERSATIONS,
  SAMPLE_PROMPTS,
  PROMPT_CATEGORIES,
  AI_MODELS,
} from '@/constants';
import { format, isAfter, isBefore, subDays, startOfWeek } from 'date-fns';
import type { ChatConversation, Prompt } from '@/types';

// ─── Animation Variants ──────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

const fadeSlideUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

// ─── Shared Helpers ──────────────────────────────────────────────────

function getLastMessage(conv: ChatConversation) {
  if (conv.messages.length === 0) return null;
  return conv.messages[conv.messages.length - 1];
}

function getModelName(modelId: string) {
  return AI_MODELS.find((m) => m.id === modelId)?.name ?? modelId;
}

function truncate(str: string, len: number) {
  if (str.length <= len) return str;
  return str.slice(0, len) + '...';
}

function relativeTime(date: Date) {
  const now = new Date();
  const diffMs = now.getTime() - new Date(date).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return format(new Date(date), 'MMM d');
}

const USAGE_DATA = [
  { day: 'Mon', value: 32 },
  { day: 'Tue', value: 18 },
  { day: 'Wed', value: 45 },
  { day: 'Thu', value: 28 },
  { day: 'Fri', value: 50 },
  { day: 'Sat', value: 12 },
  { day: 'Sun', value: 38 },
];

// ═══════════════════════════════════════════════════════════════════════
// DashboardPage
// ═══════════════════════════════════════════════════════════════════════

export function DashboardPage() {
  const navigate = useAppStore((s) => s.navigate);
  const setActiveConversation = useAppStore((s) => s.setActiveConversation);
  const conversations = useAppStore((s) => s.conversations);

  const allConvs = conversations.length > 0 ? conversations : SAMPLE_CONVERSATIONS;
  const activeConvs = allConvs.filter((c) => !c.isArchived && !c.isDeleted);
  const recentConvs = activeConvs
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 3);

  const stats = [
    {
      label: 'Total Conversations',
      value: '12',
      sub: '+3 this week',
      subColor: 'text-green-400',
      icon: MessageSquare,
      iconBg: 'bg-[#6C63FF]/20',
      iconColor: 'text-[#6C63FF]',
    },
    {
      label: 'Messages Today',
      value: '24',
      sub: '50 remaining',
      subColor: 'text-muted-foreground',
      icon: MessageCircle,
      iconBg: 'bg-[#00E5FF]/20',
      iconColor: 'text-[#00E5FF]',
    },
    {
      label: 'Favorite Prompts',
      value: '8',
      sub: undefined,
      subColor: '',
      icon: Star,
      iconBg: 'bg-[#F59E0B]/20',
      iconColor: 'text-[#F59E0B]',
    },
    {
      label: 'Days Active',
      value: '47',
      sub: '🔥 5 day streak',
      subColor: 'text-orange-400',
      icon: Flame,
      iconBg: 'bg-red-500/20',
      iconColor: 'text-red-400',
    },
  ];

  const quickActions = [
    {
      label: 'New Chat',
      description: 'Start a new conversation',
      icon: Plus,
      page: 'new-chat' as const,
      iconBg: 'bg-[#6C63FF]/20',
      iconColor: 'text-[#6C63FF]',
    },
    {
      label: 'Browse Prompts',
      description: 'Explore the prompt library',
      icon: BookOpen,
      page: 'prompt-library' as const,
      iconBg: 'bg-[#00E5FF]/20',
      iconColor: 'text-[#00E5FF]',
    },
    {
      label: 'View Favorites',
      description: 'Your saved items',
      icon: Star,
      page: 'favorites' as const,
      iconBg: 'bg-[#F59E0B]/20',
      iconColor: 'text-[#F59E0B]',
    },
    {
      label: 'Settings',
      description: 'Customize your experience',
      icon: Settings,
      page: 'settings' as const,
      iconBg: 'bg-purple-500/20',
      iconColor: 'text-purple-400',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Welcome back,{' '}
          <span className="gradient-text">Alex</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening with your AI conversations today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-6 cursor-default transition-shadow hover:shadow-[0_0_24px_rgba(108,99,255,0.08)]"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  {stat.sub && (
                    <p className={`text-xs ${stat.subColor}`}>{stat.sub}</p>
                  )}
                </div>
                <div
                  className={`w-11 h-11 rounded-xl ${stat.iconBg} flex items-center justify-center`}
                >
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Recent Conversations + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Conversations */}
        <motion.div
          className="lg:col-span-2 space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Conversations
            </h2>
            <button
              onClick={() => navigate('chat-history')}
              className="text-sm text-[#6C63FF] hover:text-[#00E5FF] transition-colors flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {recentConvs.map((conv) => {
              const lastMsg = getLastMessage(conv);
              return (
                <motion.div
                  key={conv.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.005 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => {
                    setActiveConversation(conv.id);
                    navigate('chat');
                  }}
                  className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 cursor-pointer transition-all hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(108,99,255,0.06)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-medium text-foreground truncate">
                          {conv.title}
                        </h3>
                        <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#6C63FF]/15 text-[#6C63FF]">
                          {getModelName(conv.model)}
                        </span>
                      </div>
                      {lastMsg && (
                        <p className="text-xs text-muted-foreground mt-1.5 line-clamp-1">
                          {truncate(lastMsg.content, 80)}
                        </p>
                      )}
                      {conv.tags && conv.tags.length > 0 && (
                        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                          {conv.tags.map((tag) => (
                            <span
                              key={tag}
                              className="bg-white/[0.06] text-muted-foreground text-xs px-2 py-1 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {relativeTime(conv.updatedAt)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-lg font-semibold text-foreground">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(action.page)}
                  className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 cursor-pointer transition-all hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(108,99,255,0.1)]"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${action.iconBg} flex items-center justify-center mb-3`}
                  >
                    <Icon className={`w-5 h-5 ${action.iconColor}`} />
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    {action.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {action.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Usage Chart */}
      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold text-foreground">
          Usage This Week
        </h2>
        <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-6">
          <div className="flex items-end gap-3 h-48">
            {/* Y-axis labels */}
            <div className="flex flex-col justify-between h-full pr-2 py-1">
              <span className="text-[10px] text-muted-foreground">50</span>
              <span className="text-[10px] text-muted-foreground">25</span>
              <span className="text-[10px] text-muted-foreground">0</span>
            </div>

            {/* Bars */}
            <div className="flex-1 flex items-end justify-between gap-2 h-full border-b border-white/[0.06]">
              {USAGE_DATA.map((d) => {
                const heightPct = (d.value / 50) * 100;
                return (
                  <div
                    key={d.day}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <span className="text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      {d.value}
                    </span>
                    <motion.div
                      whileHover={{ scale: 1.08, opacity: 1 }}
                      className="group relative w-full max-w-[40px] rounded-t-lg cursor-default"
                      style={{ height: `${heightPct}%` }}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: `${heightPct}%`, opacity: 0.85 }}
                      transition={{
                        duration: 0.6,
                        delay: USAGE_DATA.indexOf(d) * 0.08,
                        ease: 'easeOut',
                      }}
                    >
                      <div className="absolute inset-0 rounded-t-lg bg-gradient-to-t from-[#6C63FF] to-[#00E5FF]" />
                      {/* Tooltip */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/10 rounded-md px-2 py-1 text-[10px] text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {d.value} messages
                      </div>
                    </motion.div>
                    <span className="text-[10px] text-muted-foreground">
                      {d.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// ChatHistoryPage
// ═══════════════════════════════════════════════════════════════════════

type HistoryFilter = 'all' | 'pinned' | 'this-week' | 'this-month';

export function ChatHistoryPage() {
  const navigate = useAppStore((s) => s.navigate);
  const setActiveConversation = useAppStore((s) => s.setActiveConversation);
  const updateConversation = useAppStore((s) => s.updateConversation);
  const deleteConversation = useAppStore((s) => s.deleteConversation);
  const conversations = useAppStore((s) => s.conversations);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<HistoryFilter>('all');

  const allConvs = conversations.length > 0 ? conversations : SAMPLE_CONVERSATIONS;

  const filtered = useMemo(() => {
    let result = allConvs.filter((c) => !c.isDeleted);

    if (filter === 'pinned') result = result.filter((c) => c.isPinned);
    if (filter === 'this-week') {
      const weekAgo = subDays(new Date(), 7);
      result = result.filter((c) => isAfter(new Date(c.updatedAt), weekAgo));
    }
    if (filter === 'this-month') {
      const monthAgo = subDays(new Date(), 30);
      result = result.filter((c) => isAfter(new Date(c.updatedAt), monthAgo));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.messages.some((m) => m.content.toLowerCase().includes(q))
      );
    }

    return result.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }, [allConvs, search, filter]);

  const tabs: { key: HistoryFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'pinned', label: 'Pinned' },
    { key: 'this-week', label: 'This Week' },
    { key: 'this-month', label: 'This Month' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Chat History
        </h1>
        <p className="text-muted-foreground mt-1">
          Browse and manage all your conversations.
        </p>
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        className="space-y-4"
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
      >
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#6C63FF]/50 focus:border-[#6C63FF]/40 transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {tabs.map((tab) => (
            <motion.button
              key={tab.key}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === tab.key
                  ? 'bg-[#6C63FF]/20 text-[#6C63FF] border border-[#6C63FF]/30'
                  : 'bg-white/[0.04] text-muted-foreground border border-white/[0.06] hover:bg-white/[0.08]'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Conversation List */}
      {filtered.length === 0 ? (
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/[0.05] flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-muted-foreground/50" />
          </div>
          <p className="text-foreground font-medium">No conversations found</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try adjusting your search or filter criteria.
          </p>
        </motion.div>
      ) : (
        <motion.div
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filtered.map((conv) => {
            const lastMsg = getLastMessage(conv);
            return (
              <motion.div
                key={conv.id}
                variants={itemVariants}
                whileHover={{ scale: 1.003 }}
                whileTap={{ scale: 0.997 }}
                className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 transition-all hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(108,99,255,0.06)]"
              >
                <div className="flex items-start gap-3">
                  {/* Clickable content area */}
                  <div
                    className="min-w-0 flex-1 cursor-pointer"
                    onClick={() => {
                      setActiveConversation(conv.id);
                      navigate('chat');
                    }}
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      {conv.isPinned && (
                        <Pin className="w-3.5 h-3.5 text-[#F59E0B]" />
                      )}
                      <h3 className="text-sm font-medium text-foreground truncate">
                        {conv.title}
                      </h3>
                      <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#6C63FF]/15 text-[#6C63FF]">
                        {getModelName(conv.model)}
                      </span>
                    </div>
                    {lastMsg && (
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                        {truncate(lastMsg.content, 80)}
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {relativeTime(conv.updatedAt)}
                      </span>
                      <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />
                        {conv.messages.length} messages
                      </span>
                      {conv.tags?.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="bg-white/[0.06] text-muted-foreground text-[10px] px-1.5 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-1 shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        updateConversation(conv.id, { isPinned: !conv.isPinned });
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        conv.isPinned
                          ? 'text-[#F59E0B] hover:bg-[#F59E0B]/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.06]'
                      }`}
                      title={conv.isPinned ? 'Unpin' : 'Pin'}
                    >
                      <Pin className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        updateConversation(conv.id, { isFavorite: !conv.isFavorite });
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        conv.isFavorite
                          ? 'text-[#F59E0B] hover:bg-[#F59E0B]/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.06]'
                      }`}
                      title={conv.isFavorite ? 'Unfavorite' : 'Favorite'}
                    >
                      <Star className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        updateConversation(conv.id, { isArchived: true });
                      }}
                      className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors"
                      title="Archive"
                    >
                      <Archive className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteConversation(conv.id);
                      }}
                      className="p-2 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// PromptLibraryPage
// ═══════════════════════════════════════════════════════════════════════

export function PromptLibraryPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedPrompt, setExpandedPrompt] = useState<string | null>(null);

  const filteredPrompts = useMemo(() => {
    let result = [...SAMPLE_PROMPTS];

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q)
      );
    }

    return result.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }, [search, selectedCategory]);

  const getCategoryName = (catId: string) =>
    PROMPT_CATEGORIES.find((c) => c.id === catId)?.name ?? catId;

  const getCategoryColor = (catId: string) => {
    const map: Record<string, string> = {
      writing: 'bg-blue-500/15 text-blue-400',
      coding: 'bg-green-500/15 text-green-400',
      marketing: 'bg-pink-500/15 text-pink-400',
      business: 'bg-amber-500/15 text-amber-400',
      education: 'bg-cyan-500/15 text-cyan-400',
      creative: 'bg-purple-500/15 text-purple-400',
    };
    return map[catId] ?? 'bg-white/[0.06] text-muted-foreground';
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Prompt Library
        </h1>
        <p className="text-muted-foreground mt-1">
          Discover, save, and reuse powerful AI prompts.
        </p>
      </motion.div>

      {/* Search & Create */}
      <motion.div
        className="flex flex-col sm:flex-row gap-3"
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search prompts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#6C63FF]/50 focus:border-[#6C63FF]/40 transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('new-chat')}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#6C63FF] hover:bg-[#5a52e0] text-white text-sm font-medium transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          Create Prompt
        </motion.button>
      </motion.div>

      {/* Category Chips */}
      <motion.div
        className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedCategory(null)}
          className={`shrink-0 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            selectedCategory === null
              ? 'bg-[#6C63FF]/20 text-[#6C63FF] border border-[#6C63FF]/30'
              : 'bg-white/[0.04] text-muted-foreground border border-white/[0.06] hover:bg-white/[0.08]'
          }`}
        >
          All
        </motion.button>
        {PROMPT_CATEGORIES.map((cat) => (
          <motion.button
            key={cat.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
            }
            className={`shrink-0 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === cat.id
                ? 'bg-[#6C63FF]/20 text-[#6C63FF] border border-[#6C63FF]/30'
                : 'bg-white/[0.04] text-muted-foreground border border-white/[0.06] hover:bg-white/[0.08]'
            }`}
          >
            {cat.name}
            <span className="ml-1.5 text-xs opacity-60">({cat.count})</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Prompt Grid */}
      {filteredPrompts.length === 0 ? (
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/[0.05] flex items-center justify-center mb-4">
            <BookOpen className="w-7 h-7 text-muted-foreground/50" />
          </div>
          <p className="text-foreground font-medium">No prompts found</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try adjusting your search or category filter.
          </p>
        </motion.div>
      ) : (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredPrompts.map((prompt) => (
            <motion.div
              key={prompt.id}
              variants={itemVariants}
              whileHover={{ scale: 1.015, y: -2 }}
              whileTap={{ scale: 0.99 }}
              className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-5 transition-all hover:bg-white/[0.08] hover:shadow-[0_0_24px_rgba(108,99,255,0.08)] cursor-pointer group"
              onClick={() =>
                setExpandedPrompt(
                  expandedPrompt === prompt.id ? null : prompt.id
                )
              }
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-md ${getCategoryColor(
                        prompt.category
                      )}`}
                    >
                      {getCategoryName(prompt.category)}
                    </span>
                  </div>
                  <h3 className="text-sm font-medium text-foreground group-hover:text-[#6C63FF] transition-colors">
                    {prompt.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {prompt.description}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.85 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    // toggle favorite locally
                    const idx = SAMPLE_PROMPTS.findIndex((p) => p.id === prompt.id);
                    if (idx !== -1) SAMPLE_PROMPTS[idx].isFavorite = !SAMPLE_PROMPTS[idx].isFavorite;
                    // Force re-render via search toggle
                    setSearch(search);
                  }}
                  className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                    prompt.isFavorite
                      ? 'text-[#F59E0B] hover:bg-[#F59E0B]/10'
                      : 'text-muted-foreground/50 hover:text-[#F59E0B] hover:bg-white/[0.06]'
                  }`}
                >
                  <Star
                    className="w-4 h-4"
                    fill={prompt.isFavorite ? 'currentColor' : 'none'}
                  />
                </motion.button>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.06]">
                <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Used {prompt.usageCount} times
                </span>
                <Eye className="w-3.5 h-3.5 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
              </div>

              {/* Expanded content */}
              <AnimatePresence>
                {expandedPrompt === prompt.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 pt-3 border-t border-white/[0.06]">
                      <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap">
                        {prompt.content}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('new-chat');
                        }}
                        className="mt-3 w-full py-2 rounded-lg bg-[#6C63FF]/15 text-[#6C63FF] text-xs font-medium hover:bg-[#6C63FF]/25 transition-colors"
                      >
                        Use This Prompt
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// FavoritesPage
// ═══════════════════════════════════════════════════════════════════════

type FavTab = 'conversations' | 'prompts';

export function FavoritesPage() {
  const navigate = useAppStore((s) => s.navigate);
  const setActiveConversation = useAppStore((s) => s.setActiveConversation);
  const updateConversation = useAppStore((s) => s.updateConversation);
  const [tab, setTab] = useState<FavTab>('conversations');
  const [search, setSearch] = useState('');

  const conversations = useAppStore((s) => s.conversations);
  const allConvs = conversations.length > 0 ? conversations : SAMPLE_CONVERSATIONS;

  const favConversations = useMemo(() => {
    let result = allConvs.filter((c) => c.isFavorite && !c.isDeleted);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((c) => c.title.toLowerCase().includes(q));
    }
    return result;
  }, [allConvs, search]);

  const favPrompts = useMemo(() => {
    let result = SAMPLE_PROMPTS.filter((p) => p.isFavorite);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search]);

  const getCategoryColor = (catId: string) => {
    const map: Record<string, string> = {
      writing: 'bg-blue-500/15 text-blue-400',
      coding: 'bg-green-500/15 text-green-400',
      marketing: 'bg-pink-500/15 text-pink-400',
      business: 'bg-amber-500/15 text-amber-400',
      education: 'bg-cyan-500/15 text-cyan-400',
      creative: 'bg-purple-500/15 text-purple-400',
    };
    return map[catId] ?? 'bg-white/[0.06] text-muted-foreground';
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2">
          <Heart className="w-7 h-7 text-red-400" />
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Favorites
          </h1>
        </div>
        <p className="text-muted-foreground mt-1">
          Your saved conversations and prompts.
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        className="flex items-center gap-1 p-1 bg-white/[0.04] rounded-xl w-fit"
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
      >
        {(['conversations', 'prompts'] as FavTab[]).map((t) => (
          <motion.button
            key={t}
            whileTap={{ scale: 0.97 }}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              tab === t
                ? 'bg-white/[0.08] text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t}
            <span className="ml-1.5 text-xs opacity-60">
              ({t === 'conversations' ? favConversations.length : favPrompts.length})
            </span>
          </motion.button>
        ))}
      </motion.div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder={`Search ${tab}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#6C63FF]/50 focus:border-[#6C63FF]/40 transition-colors"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {tab === 'conversations' && (
          <motion.div
            key="conversations"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
          >
            {favConversations.length === 0 ? (
              <motion.div
                variants={scaleIn}
                initial="hidden"
                animate="visible"
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/[0.05] flex items-center justify-center mb-4">
                  <Heart className="w-7 h-7 text-muted-foreground/50" />
                </div>
                <p className="text-foreground font-medium">No favorites yet</p>
                <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                  Star your most important conversations to find them quickly
                  here.
                </p>
              </motion.div>
            ) : (
              <motion.div
                className="space-y-3"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {favConversations.map((conv) => {
                  const lastMsg = getLastMessage(conv);
                  return (
                    <motion.div
                      key={conv.id}
                      variants={itemVariants}
                      whileHover={{ scale: 1.003 }}
                      whileTap={{ scale: 0.997 }}
                      className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 transition-all hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(108,99,255,0.06)]"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="min-w-0 flex-1 cursor-pointer"
                          onClick={() => {
                            setActiveConversation(conv.id);
                            navigate('chat');
                          }}
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm font-medium text-foreground truncate">
                              {conv.title}
                            </h3>
                            <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#6C63FF]/15 text-[#6C63FF]">
                              {getModelName(conv.model)}
                            </span>
                          </div>
                          {lastMsg && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                              {truncate(lastMsg.content, 80)}
                            </p>
                          )}
                          <span className="text-[11px] text-muted-foreground mt-2 block">
                            {relativeTime(conv.updatedAt)}
                          </span>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.85 }}
                          onClick={() =>
                            updateConversation(conv.id, {
                              isFavorite: false,
                            })
                          }
                          className="p-2 rounded-lg text-[#F59E0B] hover:bg-[#F59E0B]/10 transition-colors shrink-0"
                          title="Remove from favorites"
                        >
                          <Star
                            className="w-4 h-4"
                            fill="currentColor"
                          />
                        </motion.button>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </motion.div>
        )}

        {tab === 'prompts' && (
          <motion.div
            key="prompts"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
          >
            {favPrompts.length === 0 ? (
              <motion.div
                variants={scaleIn}
                initial="hidden"
                animate="visible"
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/[0.05] flex items-center justify-center mb-4">
                  <Star className="w-7 h-7 text-muted-foreground/50" />
                </div>
                <p className="text-foreground font-medium">
                  No favorite prompts yet
                </p>
                <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                  Star your best prompts in the library to access them
                  quickly.
                </p>
              </motion.div>
            ) : (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {favPrompts.map((prompt) => (
                  <motion.div
                    key={prompt.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.99 }}
                    className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-5 transition-all hover:bg-white/[0.08] hover:shadow-[0_0_24px_rgba(108,99,255,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <span
                          className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-md mb-2 ${getCategoryColor(
                            prompt.category
                          )}`}
                        >
                          {prompt.category}
                        </span>
                        <h3 className="text-sm font-medium text-foreground">
                          {prompt.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {prompt.description}
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.85 }}
                        onClick={() => {
                          const idx = SAMPLE_PROMPTS.findIndex(
                            (p) => p.id === prompt.id
                          );
                          if (idx !== -1)
                            SAMPLE_PROMPTS[idx].isFavorite = false;
                          setSearch(search);
                        }}
                        className="p-1.5 rounded-lg text-[#F59E0B] hover:bg-[#F59E0B]/10 transition-colors shrink-0"
                        title="Remove from favorites"
                      >
                        <Star
                          className="w-4 h-4"
                          fill="currentColor"
                        />
                      </motion.button>
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/[0.06]">
                      <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Used {prompt.usageCount} times
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// ArchivedPage
// ═══════════════════════════════════════════════════════════════════════

export function ArchivedPage() {
  const navigate = useAppStore((s) => s.navigate);
  const setActiveConversation = useAppStore((s) => s.setActiveConversation);
  const updateConversation = useAppStore((s) => s.updateConversation);
  const deleteConversation = useAppStore((s) => s.deleteConversation);

  const conversations = useAppStore((s) => s.conversations);
  const allConvs = conversations.length > 0 ? conversations : SAMPLE_CONVERSATIONS;
  const archived = allConvs
    .filter((c) => c.isArchived && !c.isDeleted)
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2">
          <Archive className="w-7 h-7 text-muted-foreground" />
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Archived
          </h1>
        </div>
        <p className="text-muted-foreground mt-1">
          Restore or permanently delete archived conversations.
        </p>
      </motion.div>

      {archived.length === 0 ? (
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-20 h-20 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-5">
            <Archive className="w-9 h-9 text-muted-foreground/40" />
          </div>
          <p className="text-foreground font-medium text-lg">
            No archived conversations
          </p>
          <p className="text-sm text-muted-foreground mt-2 max-w-md">
            When you archive conversations, they&apos;ll appear here. You can
            restore them anytime or delete them permanently.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('chat-history')}
            className="mt-6 px-5 py-2.5 rounded-xl bg-[#6C63FF] hover:bg-[#5a52e0] text-white text-sm font-medium transition-colors"
          >
            Go to Chat History
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {archived.map((conv) => (
            <motion.div
              key={conv.id}
              variants={itemVariants}
              whileHover={{ scale: 1.003 }}
              className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 transition-all hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(108,99,255,0.06)]"
            >
              <div className="flex items-start gap-3">
                <div
                  className="min-w-0 flex-1 cursor-pointer"
                  onClick={() => {
                    setActiveConversation(conv.id);
                    navigate('chat');
                  }}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-medium text-foreground truncate">
                      {conv.title}
                    </h3>
                    <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#6C63FF]/15 text-[#6C63FF]">
                      {getModelName(conv.model)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {relativeTime(conv.updatedAt)}
                    </span>
                    <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" />
                      {conv.messages.length} messages
                    </span>
                    {conv.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="bg-white/[0.06] text-muted-foreground text-[10px] px-1.5 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 shrink-0">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      updateConversation(conv.id, { isArchived: false })
                    }
                    className="p-2 rounded-lg text-muted-foreground hover:text-green-400 hover:bg-green-500/10 transition-colors"
                    title="Restore"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => deleteConversation(conv.id)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Delete permanently"
                  >
                    <Trash2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}