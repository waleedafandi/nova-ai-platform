'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Sparkles,
  Menu,
  X,
  Play,
  Zap,
  Brain,
  Eye,
  Shield,
  Code2,
  MessageSquare,
  Check,
  ArrowRight,
  ChevronRight,
  Github,
  Twitter,
  Linkedin,
  Globe,
  Star,
  Cpu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useAppStore } from '@/lib/store';
import { AI_MODELS, PRICING_PLANS, FAQ_ITEMS, CHAT_SUGGESTIONS } from '@/constants';

/* ──────────────────────────────────────────────
   Animation variants
   ────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ──────────────────────────────────────────────
   Typing hook for hero
   ────────────────────────────────────────────── */
function useTypingEffect(strings: string[], typeSpeed = 60, deleteSpeed = 30, pauseTime = 2000) {
  const [display, setDisplay] = useState('');
  const indexRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    const current = strings[indexRef.current];

    if (!deletingRef.current && display === current) {
      const t = setTimeout(() => { deletingRef.current = true; }, pauseTime);
      return () => clearTimeout(t);
    }
    if (deletingRef.current && display === '') {
      const t = setTimeout(() => {
        indexRef.current = (indexRef.current + 1) % strings.length;
        deletingRef.current = false;
        setDisplay('');
      }, deleteSpeed);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setDisplay(
        deletingRef.current
          ? current.substring(0, display.length - 1)
          : current.substring(0, display.length + 1)
      );
    }, deletingRef.current ? deleteSpeed : typeSpeed);
    return () => clearTimeout(t);
  }, [display, strings, typeSpeed, deleteSpeed, pauseTime]);

  return display;
}

/* ──────────────────────────────────────────────
   Section 1 — Navigation
   ────────────────────────────────────────────── */
function NavBar() {
  const { navigate } = useAppStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Features', id: 'features' },
    { label: 'Models', id: 'models' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'FAQ', id: 'faq' },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong shadow-lg shadow-black/10' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2">
          <Sparkles className="size-5 text-primary" />
          <span className="gradient-text text-xl font-bold tracking-tight">Nova AI</span>
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            onClick={() => navigate('login')}
            className="text-muted-foreground hover:text-foreground"
          >
            Sign In
          </Button>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button onClick={() => navigate('register')} className="glow-primary-sm bg-primary hover:bg-primary/90">
              Get Started
              <ArrowRight className="size-4" />
            </Button>
          </motion.div>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-white/5 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/5 md:hidden"
          >
            <div className="glass-strong flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="rounded-lg px-3 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/5 pt-3">
                <Button variant="ghost" onClick={() => { setMobileOpen(false); navigate('login'); }} className="justify-start text-muted-foreground">
                  Sign In
                </Button>
                <Button onClick={() => { setMobileOpen(false); navigate('register'); }} className="w-full bg-primary hover:bg-primary/90">
                  Get Started <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ──────────────────────────────────────────────
   Section 2 — Hero
   ────────────────────────────────────────────── */
function HeroSection() {
  const { navigate } = useAppStore();
  const typed = useTypingEffect(CHAT_SUGGESTIONS, 50, 25, 2200);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-16">
      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #6C63FF 0%, transparent 70%)' }}
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-32 top-1/3 h-[400px] w-[400px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #00E5FF 0%, transparent 70%)' }}
          animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #22C55E 0%, transparent 70%)' }}
          animate={{ y: [0, -50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Badge
            variant="outline"
            className="mb-6 border-primary/30 bg-primary/10 px-4 py-1.5 text-primary"
          >
            <Sparkles className="mr-1 size-3" />
            Now with Vision & Code Models
          </Badge>
        </motion.div>

        <motion.h1
          className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          The Future of{' '}
          <span className="gradient-text">AI Conversations</span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Experience intelligence that understands context, remembers conversations,
          and delivers responses that feel truly human.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              onClick={() => navigate('new-chat')}
              className="h-12 rounded-xl bg-primary px-8 text-base font-semibold glow-primary hover:bg-primary/90"
            >
              Start Free <ArrowRight className="size-4" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-xl border-white/10 bg-white/5 px-8 text-base hover:bg-white/10"
            >
              <Play className="size-4" /> Watch Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Typing effect */}
        <motion.div
          className="mt-12 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="glass flex max-w-lg items-center gap-3 rounded-2xl px-5 py-3">
            <MessageSquare className="size-4 shrink-0 text-primary" />
            <span className="text-sm text-muted-foreground">
              {typed}
              <span className="typing-cursor" />
            </span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          variants={staggerContainer}
        >
          {[
            { value: '10M+', label: 'Users' },
            { value: '99.9%', label: 'Uptime' },
            { value: '< 200ms', label: 'Response' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              custom={i}
              className="glass glass-hover flex flex-col items-center gap-1 rounded-2xl px-6 py-5 transition-all duration-300"
            >
              <span className="text-2xl font-bold sm:text-3xl">
                <span className="gradient-text">{stat.value}</span>
              </span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="h-10 w-6 rounded-full border-2 border-white/20 p-1">
          <motion.div
            className="h-2 w-1.5 rounded-full bg-primary"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Section 3 — Features
   ────────────────────────────────────────────── */
const FEATURES = [
  {
    icon: Brain,
    title: 'Smart Context',
    description: 'Remembers your entire conversation history and uses it to deliver relevant, coherent responses every time.',
    color: '#6C63FF',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized inference pipeline delivers responses in under 200ms, making real-time conversations feel natural.',
    color: '#00E5FF',
  },
  {
    icon: Cpu,
    title: 'Multi-Model',
    description: 'Switch between specialized models — Pro for reasoning, Fast for speed, Code for development, Vision for images.',
    color: '#22C55E',
  },
  {
    icon: Code2,
    title: 'Code Expert',
    description: 'Write, debug, and optimize code across 50+ languages with deep understanding of frameworks and best practices.',
    color: '#F59E0B',
  },
  {
    icon: Eye,
    title: 'Vision AI',
    description: 'Upload images, screenshots, and documents. Get detailed analysis, descriptions, and insights from visual content.',
    color: '#EC4899',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'End-to-end encryption, zero data retention, and enterprise-grade security keep your conversations completely private.',
    color: '#6C63FF',
  },
];

function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="features" className="relative py-24 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} custom={0}>
            <Badge variant="secondary" className="mb-4">Features</Badge>
          </motion.div>
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            variants={fadeUp}
            custom={1}
          >
            Powerful Features,{' '}
            <span className="gradient-text">Beautiful Design</span>
          </motion.h2>
          <motion.p
            className="mt-4 text-muted-foreground"
            variants={fadeUp}
            custom={2}
          >
            Everything you need for intelligent conversations, wrapped in an
            interface that&apos;s a joy to use.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.05]"
              style={
                {
                  '--glow-color': feature.color,
                } as React.CSSProperties
              }
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${feature.color}10, transparent 40%)`,
                }}
              />
              <div className="relative z-10">
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]"
                  style={{ color: feature.color }}
                >
                  <feature.icon className="size-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Section 4 — AI Demo
   ────────────────────────────────────────────── */
function AIDemoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeModel, setActiveModel] = useState('nova-pro');
  const [visibleChars, setVisibleChars] = useState(0);
  const hasStartedRef = useRef(false);
  const modelKeyRef = useRef('nova-pro');

  const aiResponse =
    "That's a great question! Machine learning is a subset of artificial intelligence where computers learn patterns from data without being explicitly programmed.\n\nThink of it like teaching a child to recognize animals — you don't explain every feature, you show them many examples and they learn to identify patterns on their own.\n\n**Key types include:**\n• **Supervised Learning** — learning from labeled examples\n• **Unsupervised Learning** — finding hidden patterns\n• **Reinforcement Learning** — learning through trial and reward";

  const typingDone = visibleChars >= aiResponse.length;

  // Start typing when section scrolls into view
  useEffect(() => {
    if (inView && !hasStartedRef.current) {
      hasStartedRef.current = true;
    }
  }, [inView]);

  // Typing animation timer
  useEffect(() => {
    if (!hasStartedRef.current || typingDone) return;
    const timer = setTimeout(() => setVisibleChars((c) => c + 1), 15);
    return () => clearTimeout(timer);
  }, [visibleChars, aiResponse.length, typingDone]);

  const handleModelChange = (modelId: string) => {
    if (modelId !== activeModel) {
      modelKeyRef.current = modelId;
      setVisibleChars(0);
      hasStartedRef.current = true;
      setActiveModel(modelId);
    }
  };

  return (
    <section className="relative py-24 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} custom={0}>
            <Badge variant="secondary" className="mb-4">Live Demo</Badge>
          </motion.div>
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            variants={fadeUp}
            custom={1}
          >
            See Nova in{' '}
            <span className="gradient-text">Action</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="mx-auto mt-12 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="glass overflow-hidden rounded-2xl border border-white/[0.08]">
            {/* Chat header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="size-3 rounded-full bg-red-500/60" />
                  <div className="size-3 rounded-full bg-yellow-500/60" />
                  <div className="size-3 rounded-full bg-green-500/60" />
                </div>
                <span className="ml-2 text-xs text-muted-foreground">Nova Chat</span>
              </div>
              <Badge variant="outline" className="border-primary/30 text-xs text-primary">
                <Sparkles className="mr-1 size-3" />
                {activeModel}
              </Badge>
            </div>

            {/* Chat body */}
            <div className="space-y-4 p-5 sm:p-6">
              {/* User message */}
              <motion.div
                className="ml-auto flex max-w-[85%] flex-col items-end"
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                <div className="rounded-2xl rounded-tr-md bg-primary/20 px-4 py-3 text-sm">
                  Can you explain machine learning in simple terms?
                </div>
                <span className="mt-1 text-xs text-muted-foreground">You</span>
              </motion.div>

              {/* AI response */}
              <motion.div
                className="mr-auto flex max-w-[85%] flex-col items-start"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.4 }}
              >
                <div className="rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-sm leading-relaxed">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="size-3.5 text-primary" />
                    <span className="text-xs font-medium text-primary">Nova AI</span>
                  </div>
                  <div className="whitespace-pre-wrap text-muted-foreground">
                    {aiResponse.slice(0, visibleChars)}
                    {!typingDone && <span className="typing-cursor" />}
                  </div>
                </div>
                <span className="mt-1 text-xs text-muted-foreground">Nova AI</span>
              </motion.div>
            </div>
          </div>

          {/* Model selector chips */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {AI_MODELS.map((model) => (
              <motion.button
                key={model.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleModelChange(model.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                  activeModel === model.id
                    ? 'border-primary/50 bg-primary/20 text-primary'
                    : 'border-white/[0.08] bg-white/[0.03] text-muted-foreground hover:border-white/20 hover:text-foreground'
                }`}
              >
                {model.icon} {model.name}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Section 5 — Models
   ────────────────────────────────────────────── */
function ModelsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="models" className="relative py-24 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} custom={0}>
            <Badge variant="secondary" className="mb-4">Models</Badge>
          </motion.div>
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            variants={fadeUp}
            custom={1}
          >
            Choose Your{' '}
            <span className="gradient-text">Model</span>
          </motion.h2>
          <motion.p
            className="mt-4 text-muted-foreground"
            variants={fadeUp}
            custom={2}
          >
            Each model is optimized for different tasks. Pick the one that fits
            your workflow.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          {AI_MODELS.map((model, i) => (
            <motion.div
              key={model.id}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.05]"
            >
              {model.isPremium && (
                <div className="absolute right-3 top-3">
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-[10px] font-bold text-white border-0">
                    <Star className="mr-0.5 size-2.5" /> PRO
                  </Badge>
                </div>
              )}

              <div className="mb-4 text-3xl">{model.icon}</div>
              <h3 className="text-lg font-semibold">{model.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{model.description}</p>

              <div className="mt-5 flex-1 space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Cpu className="size-3.5 text-primary" />
                  <span>{(model.maxTokens / 1000).toFixed(0)}K max tokens</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Zap className="size-3.5 text-primary" />
                  <span>Streaming support</span>
                </div>
                {model.supportsVision && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Eye className="size-3.5 text-primary" />
                    <span>Vision capabilities</span>
                  </div>
                )}
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-5">
                <Button
                  variant={model.isPremium ? 'outline' : 'default'}
                  className={`w-full ${
                    model.isPremium
                      ? 'border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary'
                      : 'bg-primary hover:bg-primary/90'
                  }`}
                >
                  Select Model
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Section 6 — Pricing
   ────────────────────────────────────────────── */
function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [yearly, setYearly] = useState(false);
  const { navigate } = useAppStore();

  return (
    <section id="pricing" className="relative py-24 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} custom={0}>
            <Badge variant="secondary" className="mb-4">Pricing</Badge>
          </motion.div>
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            variants={fadeUp}
            custom={1}
          >
            Simple,{' '}
            <span className="gradient-text">Transparent Pricing</span>
          </motion.h2>
          <motion.p
            className="mt-4 text-muted-foreground"
            variants={fadeUp}
            custom={2}
          >
            Start for free, upgrade when you&apos;re ready. No hidden fees, no surprises.
          </motion.p>

          {/* Toggle */}
          <motion.div
            className="mt-8 flex items-center justify-center gap-3"
            variants={fadeUp}
            custom={3}
          >
            <span className={`text-sm ${!yearly ? 'text-foreground' : 'text-muted-foreground'}`}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative h-7 w-12 rounded-full transition-colors ${
                yearly ? 'bg-primary' : 'bg-white/10'
              }`}
            >
              <motion.div
                className="absolute top-0.5 size-6 rounded-full bg-white shadow-md"
                animate={{ left: yearly ? '22px' : '2px' }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm ${yearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Yearly
              <span className="ml-1.5 rounded-full bg-green-500/10 px-2 py-0.5 text-xs font-medium text-green-400">
                Save 20%
              </span>
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          {PRICING_PLANS.map((plan, i) => {
            const price = yearly
              ? Math.round(plan.price * 0.8)
              : plan.price;

            return (
              <motion.div
                key={plan.id}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative flex flex-col overflow-hidden rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
                  plan.isPopular
                    ? 'border-primary/30 bg-white/[0.05] glow-primary'
                    : 'border-white/[0.08] bg-white/[0.03] hover:border-white/[0.15] hover:bg-white/[0.05]'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute right-4 top-4">
                    <Badge className="bg-primary text-[10px] font-bold text-white border-0">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">
                    {price === 0 ? 'Free' : `$${price}`}
                  </span>
                  {price > 0 && (
                    <span className="text-sm text-muted-foreground">/mo</span>
                  )}
                </div>
                {yearly && price > 0 && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Billed annually (${Math.round(price * 12)}/year)
                  </p>
                )}

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-green-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-8">
                  <Button
                    variant={plan.isPopular ? 'default' : 'outline'}
                    className={`w-full ${
                      plan.isPopular
                        ? 'bg-primary hover:bg-primary/90'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                    onClick={() => navigate('register')}
                  >
                    {price === 0 ? 'Get Started Free' : 'Start Free Trial'}
                    <ChevronRight className="size-4" />
                  </Button>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Section 7 — FAQ
   ────────────────────────────────────────────── */
function FAQSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" className="relative py-24 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} custom={0}>
            <Badge variant="secondary" className="mb-4">FAQ</Badge>
          </motion.div>
          <motion.h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            variants={fadeUp}
            custom={1}
          >
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-6">
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="border-white/[0.06] last:border-0"
                >
                  <AccordionTrigger className="text-left text-sm font-medium text-foreground hover:no-underline sm:text-base">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Section 8 — CTA
   ────────────────────────────────────────────── */
function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { navigate } = useAppStore();

  return (
    <section className="relative py-24 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] px-6 py-16 text-center sm:px-12 sm:py-24"
        >
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
              style={{ background: 'radial-gradient(circle, #6C63FF 0%, transparent 70%)' }}
            />
            <div className="absolute bottom-0 left-1/4 h-[300px] w-[400px] translate-y-1/2 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #00E5FF 0%, transparent 70%)' }}
            />
          </div>

          <div className="relative z-10">
            <motion.h2
              className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
              variants={fadeUp}
              custom={0}
            >
              Ready to{' '}
              <span className="gradient-text">Transform</span>
              {' '}Your Workflow?
            </motion.h2>
            <motion.p
              className="mx-auto mt-4 max-w-xl text-muted-foreground"
              variants={fadeUp}
              custom={1}
            >
              Join millions of professionals who use Nova AI to write better,
              code faster, and think deeper.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
              variants={fadeUp}
              custom={2}
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Button
                  size="lg"
                  onClick={() => navigate('register')}
                  className="h-12 rounded-xl bg-primary px-8 text-base font-semibold glow-primary hover:bg-primary/90"
                >
                  Get Started for Free <ArrowRight className="size-4" />
                </Button>
              </motion.div>
            </motion.div>
            <motion.p
              className="mt-4 text-sm text-muted-foreground"
              variants={fadeUp}
              custom={3}
            >
              No credit card required &middot; Free forever plan available
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   Section 9 — Footer
   ────────────────────────────────────────────── */
const FOOTER_LINKS = {
  Product: ['Features', 'Models', 'Pricing', 'API', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Documentation', 'Guides', 'Community', 'Status'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
};

function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <Sparkles className="size-5 text-primary" />
              <span className="gradient-text text-lg font-bold">Nova AI</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The next generation of AI conversations. Built for the future.
            </p>
            <div className="mt-4 flex items-center gap-3">
              {[Twitter, Github, Linkedin, Globe].map((Icon, i) => (
                <button
                  key={i}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold">{title}</h4>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Nova AI. All rights reserved.
          </p>
          <Badge variant="outline" className="border-white/10 text-xs text-muted-foreground">
            Built with <span className="mx-0.5 text-primary">&#10022;</span> Nova AI
          </Badge>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────
   Landing Page — Main Export
   ────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background noise-overlay">
      {/* Noise overlay via pseudo-element, but we need an actual wrapper */}
      <div className="relative z-10">
        <NavBar />
        <main>
          <HeroSection />
          <FeaturesSection />
          <AIDemoSection />
          <ModelsSection />
          <PricingSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </div>
  );
}