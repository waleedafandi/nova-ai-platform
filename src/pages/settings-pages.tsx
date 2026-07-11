'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Download,
  Monitor,
  Moon,
  Sun,
  ChevronRight,
  Shield,
  Smartphone,
  Laptop,
  Globe,
  Link2,
  Unlink,
  Pencil,
  Key,
  LogOut,
  Sparkles,
  Zap,
  Eye,
  Code,
  Volume2,
  Bell,
  Keyboard,
  MessageSquare,
  FileText,
  Clock,
  CheckCheck,
  ExternalLink,
  Github,
  Search,
  User,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { SAMPLE_USER, PRICING_PLANS, SAMPLE_NOTIFICATIONS, KEYBOARD_SHORTCUTS, AI_MODELS } from '@/constants';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

// ─── Animation Variants ───────────────────────────────────────────────
const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } },
};

// ─── Glass Card Wrapper ───────────────────────────────────────────────
function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className={`bg-white/[0.05] border border-white/[0.08] rounded-2xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ─── Section Heading ──────────────────────────────────────────────────
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
      {children}
    </h3>
  );
}

// ─── Glass Input ──────────────────────────────────────────────────────
function GlassInput({
  label,
  ...props
}: React.ComponentProps<typeof Input> & { label?: string }) {
  return (
    <div className="space-y-2">
      {label && <Label className="text-sm text-white/70">{label}</Label>}
      <Input
        className="bg-white/[0.04] border-white/[0.08] rounded-xl text-white placeholder:text-white/30 focus:border-primary/50 focus:ring-primary/30"
        {...props}
      />
    </div>
  );
}

// ─── Notification Icon Mapper ─────────────────────────────────────────
function getNotificationIcon(type: string) {
  switch (type) {
    case 'success':
      return <CheckCircle className="h-5 w-5 text-success" />;
    case 'warning':
      return <AlertTriangle className="h-5 w-5 text-warning" />;
    case 'error':
      return <XCircle className="h-5 w-5 text-destructive" />;
    default:
      return <Info className="h-5 w-5 text-accent" />;
  }
}

function getNotificationBorderColor(type: string) {
  switch (type) {
    case 'success':
      return 'border-l-success';
    case 'warning':
      return 'border-l-warning';
    case 'error':
      return 'border-l-destructive';
    default:
      return 'border-l-accent';
  }
}

// ═══════════════════════════════════════════════════════════════════════
//  PROFILE PAGE
// ═══════════════════════════════════════════════════════════════════════
export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('personal');

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-4 md:p-8">
      {/* Profile Header */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="relative overflow-hidden rounded-2xl bg-white/[0.05] border border-white/[0.08] p-6 md:p-8"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/5 pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar with gradient border */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent p-[3px]">
              <div className="w-full h-full rounded-full bg-[#09090B] flex items-center justify-center">
                <span className="text-2xl font-bold gradient-text">
                  {SAMPLE_USER.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-success flex items-center justify-center border-2 border-[#09090B]">
              <CheckCircle className="h-3.5 w-3.5 text-white" />
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-1">
              <h1 className="text-2xl font-bold text-white">{SAMPLE_USER.name}</h1>
              <Badge className="bg-primary/20 text-primary border-primary/30 w-fit mx-auto sm:mx-0">
                Pro
              </Badge>
            </div>
            <p className="text-white/50 text-sm mb-3">{SAMPLE_USER.email}</p>
            <p className="text-white/70 text-sm max-w-md">{SAMPLE_USER.bio}</p>
          </div>

          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-2 flex-shrink-0">
            <Pencil className="h-4 w-4" />
            Edit Profile
          </Button>
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white/[0.05] border border-white/[0.08] rounded-xl p-1 h-auto w-full sm:w-auto grid grid-cols-3 sm:inline-flex">
          <TabsTrigger
            value="personal"
            className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary text-white/50 transition-all"
          >
            Personal Info
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary text-white/50 transition-all"
          >
            Security
          </TabsTrigger>
          <TabsTrigger
            value="connected"
            className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary text-white/50 transition-all"
          >
            Connected Accounts
          </TabsTrigger>
        </TabsList>

        {/* ── Personal Info Tab ─────────────────────────────────────── */}
        <TabsContent value="personal">
          <GlassCard>
            <SectionHeading>
              <User className="h-5 w-5 text-primary" />
              Personal Information
            </SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassInput label="Full Name" defaultValue={SAMPLE_USER.name} />
              <GlassInput label="Email" type="email" defaultValue={SAMPLE_USER.email} />
              <div className="md:col-span-2 space-y-2">
                <Label className="text-sm text-white/70">Bio</Label>
                <Textarea
                  className="bg-white/[0.04] border-white/[0.08] rounded-xl text-white placeholder:text-white/30 focus:border-primary/50 focus:ring-primary/30 min-h-[100px] resize-none"
                  defaultValue={SAMPLE_USER.bio}
                />
              </div>
              <GlassInput label="Location" defaultValue="San Francisco, CA" />
              <GlassInput label="Website" defaultValue="https://alexjohnson.dev" />
            </div>
            <div className="flex justify-end mt-6">
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl">
                Save Changes
              </Button>
            </div>
          </GlassCard>
        </TabsContent>

        {/* ── Security Tab ──────────────────────────────────────────── */}
        <TabsContent value="security">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            {/* Change Password */}
            <GlassCard>
              <SectionHeading>
                <Key className="h-5 w-5 text-primary" />
                Change Password
              </SectionHeading>
              <div className="space-y-4 max-w-md">
                <GlassInput label="Current Password" type="password" placeholder="Enter current password" />
                <GlassInput label="New Password" type="password" placeholder="Enter new password" />
                <GlassInput label="Confirm Password" type="password" placeholder="Confirm new password" />
              </div>
              <div className="flex justify-end mt-6">
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl">
                  Update Password
                </Button>
              </div>
            </GlassCard>

            {/* Two-Factor Auth */}
            <GlassCard>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Two-Factor Authentication</h3>
                    <p className="text-sm text-white/50">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                </div>
                <Switch className="data-[state=checked]:bg-primary" />
              </div>
            </GlassCard>

            {/* Active Sessions */}
            <GlassCard>
              <SectionHeading>
                <Smartphone className="h-5 w-5 text-primary" />
                Active Sessions
              </SectionHeading>
              <motion.div variants={staggerContainer} className="space-y-3">
                {[
                  {
                    device: 'Chrome on MacOS',
                    icon: <Laptop className="h-5 w-5" />,
                    time: 'Active now',
                    location: 'San Francisco, US',
                    current: true,
                  },
                  {
                    device: 'Safari on iPhone',
                    icon: <Smartphone className="h-5 w-5" />,
                    time: '2 hours ago',
                    location: 'San Francisco, US',
                    current: false,
                  },
                  {
                    device: 'Firefox on Windows',
                    icon: <Monitor className="h-5 w-5" />,
                    time: '1 day ago',
                    location: 'New York, US',
                    current: false,
                  },
                ].map((session, i) => (
                  <motion.div
                    key={i}
                    variants={staggerItem}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white/[0.06] flex items-center justify-center text-white/60">
                        {session.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-white">{session.device}</p>
                          {session.current && (
                            <Badge variant="outline" className="text-[10px] text-success border-success/30">
                              Current
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-white/40">{session.time} · {session.location}</p>
                      </div>
                    </div>
                    {!session.current && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white/40 hover:text-destructive hover:bg-destructive/10 rounded-lg"
                      >
                        <LogOut className="h-4 w-4 mr-1" />
                        Revoke
                      </Button>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </GlassCard>
          </motion.div>
        </TabsContent>

        {/* ── Connected Accounts Tab ────────────────────────────────── */}
        <TabsContent value="connected">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
            {[
              {
                name: 'GitHub',
                icon: <Github className="h-5 w-5" />,
                connected: true,
                username: '@alexjohnson',
                color: 'text-white',
                bgColor: 'bg-white/10',
              },
              {
                name: 'Google',
                icon: <Globe className="h-5 w-5" />,
                connected: true,
                username: 'alex@gmail.com',
                color: 'text-white',
                bgColor: 'bg-white/10',
              },
              {
                name: 'Slack',
                icon: <MessageSquare className="h-5 w-5" />,
                connected: false,
                username: undefined,
                color: 'text-white',
                bgColor: 'bg-white/10',
              },
            ].map((account, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${account.bgColor} flex items-center justify-center ${account.color}`}>
                    {account.icon}
                  </div>
                  <div>
                    <p className="font-medium text-white">{account.name}</p>
                    {account.connected ? (
                      <p className="text-sm text-success flex items-center gap-1">
                        <CheckCircle className="h-3.5 w-3.5" />
                        Connected as {account.username}
                      </p>
                    ) : (
                      <p className="text-sm text-white/40">Not connected</p>
                    )}
                  </div>
                </div>
                {account.connected ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-white/10 text-white/60 hover:text-destructive hover:border-destructive/30 hover:bg-destructive/10"
                  >
                    <Unlink className="h-4 w-4 mr-2" />
                    Disconnect
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-primary/30 text-primary hover:bg-primary/10"
                  >
                    <Link2 className="h-4 w-4 mr-2" />
                    Connect
                  </Button>
                )}
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  SETTINGS PAGE
// ═══════════════════════════════════════════════════════════════════════
export function SettingsPage() {
  const { user, updatePreferences } = useAppStore();
  const prefs = user?.preferences ?? SAMPLE_USER.preferences;

  const [fontSize, setFontSize] = useState(16);
  const [temperature, setTemperature] = useState(prefs.temperature);
  const [maxTokens, setMaxTokens] = useState(prefs.maxTokens);
  const [selectedTheme, setSelectedTheme] = useState<string>(prefs.theme);
  const [responseStyle, setResponseStyle] = useState<string>(prefs.responseStyle);
  const [codeFont, setCodeFont] = useState('JetBrains Mono');

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-4 md:p-8">
      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-white/50 text-sm">Customize your Nova AI experience</p>
      </motion.div>

      <Tabs defaultValue="appearance" className="w-full">
        <TabsList className="bg-white/[0.05] border border-white/[0.08] rounded-xl p-1 h-auto w-full overflow-x-auto no-scrollbar flex gap-1">
          {['appearance', 'ai-preferences', 'notifications', 'shortcuts', 'about'].map(
            (tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary text-white/50 transition-all whitespace-nowrap text-sm"
              >
                {tab
                  .split('-')
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(' ')}
              </TabsTrigger>
            )
          )}
        </TabsList>

        {/* ── Appearance Tab ────────────────────────────────────────── */}
        <TabsContent value="appearance">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            {/* Theme Selector */}
            <GlassCard>
              <SectionHeading>
                <Sun className="h-5 w-5 text-primary" />
                Theme
              </SectionHeading>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'dark', label: 'Dark', icon: Moon, desc: 'Easy on the eyes' },
                  { id: 'light', label: 'Light', icon: Sun, desc: 'Bright & clean' },
                  { id: 'system', label: 'System', icon: Monitor, desc: 'Match your OS' },
                ].map((theme) => {
                  const Icon = theme.icon;
                  const isSelected = selectedTheme === theme.id;
                  return (
                    <motion.button
                      key={theme.id}
                      variants={staggerItem}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedTheme(theme.id);
                        updatePreferences({ theme: theme.id as 'dark' | 'light' | 'system' });
                      }}
                      className={`relative flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-primary/10 border-primary/40 glow-primary-sm'
                          : 'bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]'
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="theme-indicator"
                          className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center"
                        >
                          <CheckCircle className="h-3 w-3 text-white" />
                        </motion.div>
                      )}
                      <Icon className={`h-8 w-8 ${isSelected ? 'text-primary' : 'text-white/40'}`} />
                      <div className="text-center">
                        <p className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-white/60'}`}>
                          {theme.label}
                        </p>
                        <p className="text-xs text-white/30">{theme.desc}</p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </GlassCard>

            {/* Font Size */}
            <GlassCard>
              <SectionHeading>
                <span className="text-lg font-bold" style={{ fontSize: `${fontSize}px` }}>A</span>
                Font Size
              </SectionHeading>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/50">Small</span>
                  <span className="text-white/50">Large</span>
                </div>
                <Slider
                  value={[fontSize]}
                  onValueChange={([v]) => setFontSize(v)}
                  min={12}
                  max={22}
                  step={1}
                  className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary [&>span:first-child]:bg-white/10 [&>span:first-child>span]:bg-primary"
                />
                <p className="text-center text-sm text-white/40">
                  {fontSize}px
                </p>
              </div>
            </GlassCard>

            {/* Compact Mode */}
            <GlassCard>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">Compact Mode</h3>
                  <p className="text-sm text-white/50">Reduce spacing and padding for a denser UI</p>
                </div>
                <Switch className="data-[state=checked]:bg-primary" />
              </div>
            </GlassCard>

            {/* Code Font */}
            <GlassCard>
              <SectionHeading>
                <Code className="h-5 w-5 text-primary" />
                Code Font
              </SectionHeading>
              <div className="max-w-xs">
                <Select value={codeFont} onValueChange={setCodeFont}>
                  <SelectTrigger className="bg-white/[0.04] border-white/[0.08] rounded-xl text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a2e] border-white/[0.08]">
                    <SelectItem value="JetBrains Mono" className="text-white/80 focus:bg-white/[0.06] focus:text-white">JetBrains Mono</SelectItem>
                    <SelectItem value="Fira Code" className="text-white/80 focus:bg-white/[0.06] focus:text-white">Fira Code</SelectItem>
                    <SelectItem value="Source Code Pro" className="text-white/80 focus:bg-white/[0.06] focus:text-white">Source Code Pro</SelectItem>
                    <SelectItem value="Cascadia Code" className="text-white/80 focus:bg-white/[0.06] focus:text-white">Cascadia Code</SelectItem>
                    <SelectItem value="Monaco" className="text-white/80 focus:bg-white/[0.06] focus:text-white">Monaco</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </GlassCard>
          </motion.div>
        </TabsContent>

        {/* ── AI Preferences Tab ────────────────────────────────────── */}
        <TabsContent value="ai-preferences">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            {/* Default Model */}
            <GlassCard>
              <SectionHeading>
                <Sparkles className="h-5 w-5 text-primary" />
                Default Model
              </SectionHeading>
              <div className="max-w-md">
                <Select
                  value={prefs.aiModel}
                  onValueChange={(v) => updatePreferences({ aiModel: v })}
                >
                  <SelectTrigger className="bg-white/[0.04] border-white/[0.08] rounded-xl text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a2e] border-white/[0.08]">
                    {AI_MODELS.map((model) => (
                      <SelectItem
                        key={model.id}
                        value={model.id}
                        className="text-white/80 focus:bg-white/[0.06] focus:text-white"
                      >
                        <span className="flex items-center gap-2">
                          <span>{model.icon}</span>
                          <span>{model.name}</span>
                          {model.isPremium && (
                            <Badge className="text-[10px] bg-warning/20 text-warning border-warning/30 ml-1">
                              Premium
                            </Badge>
                          )}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </GlassCard>

            {/* Temperature */}
            <GlassCard>
              <SectionHeading>
                <Zap className="h-5 w-5 text-primary" />
                Temperature
              </SectionHeading>
              <p className="text-sm text-white/50 mb-4">
                Higher values produce more creative, unpredictable responses. Lower values are more focused and deterministic.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/50">Precise (0)</span>
                  <span className="text-white/50">Creative (2)</span>
                </div>
                <Slider
                  value={[temperature]}
                  onValueChange={([v]) => {
                    setTemperature(v);
                    updatePreferences({ temperature: v });
                  }}
                  min={0}
                  max={2}
                  step={0.1}
                  className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary [&>span:first-child]:bg-white/10 [&>span:first-child>span]:bg-primary"
                />
                <p className="text-center text-2xl font-bold gradient-text">
                  {temperature.toFixed(1)}
                </p>
              </div>
            </GlassCard>

            {/* Max Tokens */}
            <GlassCard>
              <SectionHeading>
                <FileText className="h-5 w-5 text-primary" />
                Max Tokens
              </SectionHeading>
              <p className="text-sm text-white/50 mb-4">
                Maximum number of tokens in the AI response.
              </p>
              <div className="space-y-4">
                <Slider
                  value={[maxTokens]}
                  onValueChange={([v]) => {
                    setMaxTokens(v);
                    updatePreferences({ maxTokens: v });
                  }}
                  min={256}
                  max={16384}
                  step={256}
                  className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary [&>span:first-child]:bg-white/10 [&>span:first-child>span]:bg-primary"
                />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/40">256</span>
                  <span className="text-sm font-medium text-white">{maxTokens.toLocaleString()} tokens</span>
                  <span className="text-sm text-white/40">16,384</span>
                </div>
              </div>
            </GlassCard>

            {/* Response Style */}
            <GlassCard>
              <SectionHeading>
                <MessageSquare className="h-5 w-5 text-primary" />
                Response Style
              </SectionHeading>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'concise', label: 'Concise', desc: 'Short and to the point', icon: '⚡' },
                  { id: 'balanced', label: 'Balanced', desc: 'Middle ground approach', icon: '⚖' },
                  { id: 'detailed', label: 'Detailed', desc: 'Comprehensive and thorough', icon: '📖' },
                ].map((style) => {
                  const isSelected = responseStyle === style.id;
                  return (
                    <motion.button
                      key={style.id}
                      variants={staggerItem}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setResponseStyle(style.id);
                        updatePreferences({ responseStyle: style.id as 'concise' | 'balanced' | 'detailed' });
                      }}
                      className={`relative flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all cursor-pointer text-center ${
                        isSelected
                          ? 'bg-primary/10 border-primary/40 glow-primary-sm'
                          : 'bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]'
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="style-indicator"
                          className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center"
                        >
                          <CheckCircle className="h-3 w-3 text-white" />
                        </motion.div>
                      )}
                      <span className="text-2xl">{style.icon}</span>
                      <div>
                        <p className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-white/60'}`}>
                          {style.label}
                        </p>
                        <p className="text-xs text-white/30 mt-0.5">{style.desc}</p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </GlassCard>

            {/* Stream Responses */}
            <GlassCard>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    Stream Responses
                  </h3>
                  <p className="text-sm text-white/50 mt-1">
                    Display AI responses as they are generated in real-time
                  </p>
                </div>
                <Switch
                  defaultChecked
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            </GlassCard>
          </motion.div>
        </TabsContent>

        {/* ── Notifications Settings Tab ─────────────────────────────── */}
        <TabsContent value="notifications">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
            {[
              {
                title: 'Email Notifications',
                desc: 'Receive email updates about your account activity',
                icon: <Bell className="h-5 w-5 text-primary" />,
                defaultChecked: true,
              },
              {
                title: 'Push Notifications',
                desc: 'Get push notifications in your browser',
                icon: <Bell className="h-5 w-5 text-accent" />,
                defaultChecked: true,
              },
              {
                title: 'Sound',
                desc: 'Play a sound when you receive a new notification',
                icon: <Volume2 className="h-5 w-5 text-warning" />,
                defaultChecked: false,
              },
              {
                title: 'Daily Digest',
                desc: 'Receive a daily summary of your activity',
                icon: <FileText className="h-5 w-5 text-success" />,
                defaultChecked: true,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.05] border border-white/[0.08]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white">{item.title}</h3>
                    <p className="text-xs text-white/40 mt-0.5">{item.desc}</p>
                  </div>
                </div>
                <Switch defaultChecked={item.defaultChecked} className="data-[state=checked]:bg-primary" />
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* ── Keyboard Shortcuts Tab ─────────────────────────────────── */}
        <TabsContent value="shortcuts">
          <GlassCard>
            <SectionHeading>
              <Keyboard className="h-5 w-5 text-primary" />
              Keyboard Shortcuts
            </SectionHeading>
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-2">
              {KEYBOARD_SHORTCUTS.map((shortcut, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-white/[0.04] transition-colors"
                >
                  <span className="text-sm text-white/60">{shortcut.description}</span>
                  <div className="flex items-center gap-1.5">
                    {shortcut.keys.map((key, j) => (
                      <span
                        key={j}
                        className="bg-white/[0.06] border border-white/[0.1] rounded-lg px-2.5 py-1 text-xs font-mono text-white/70"
                      >
                        {key}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </GlassCard>
        </TabsContent>

        {/* ── About Tab ─────────────────────────────────────────────── */}
        <TabsContent value="about">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
            <GlassCard>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Sparkles className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold gradient-text">Nova AI</h2>
                  <p className="text-sm text-white/50">Version 2.4.1</p>
                </div>
              </div>
              <Separator className="bg-white/[0.06] mb-6" />
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2">
                  <span className="text-white/50">Build</span>
                  <span className="text-white/80 font-mono">2025.01.15-stable</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-white/50">Runtime</span>
                  <span className="text-white/80 font-mono">Next.js 16 / React 19</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-white/50">Model Engine</span>
                  <span className="text-white/80 font-mono">Nova v3.2</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard>
              <SectionHeading>
                <ExternalLink className="h-5 w-5 text-primary" />
                Links
              </SectionHeading>
              <motion.div variants={staggerContainer} className="space-y-2">
                {[
                  { label: 'Terms of Service', href: '#' },
                  { label: 'Privacy Policy', href: '#' },
                  { label: 'Contact Support', href: '#' },
                ].map((link, i) => (
                  <motion.a
                    key={i}
                    href={link.href}
                    variants={staggerItem}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.04] transition-colors group cursor-pointer"
                  >
                    <span className="text-sm text-white/70 group-hover:text-white transition-colors">
                      {link.label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-white/20 group-hover:text-white/50 transition-colors" />
                  </motion.a>
                ))}
              </motion.div>
            </GlassCard>

            <motion.div
              variants={fadeIn}
              className="text-center py-6 text-sm text-white/30"
            >
              Made with <span className="text-primary">✦</span> by Nova AI Team
            </motion.div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  BILLING PAGE
// ═══════════════════════════════════════════════════════════════════════

const INVOICES = [
  { id: 'INV-001', date: 'Jan 15, 2025', description: 'Pro Plan - Monthly', amount: '$20.00', status: 'Paid' as const },
  { id: 'INV-002', date: 'Dec 15, 2024', description: 'Pro Plan - Monthly', amount: '$20.00', status: 'Paid' as const },
  { id: 'INV-003', date: 'Nov 15, 2024', description: 'Pro Plan - Monthly', amount: '$20.00', status: 'Paid' as const },
  { id: 'INV-004', date: 'Oct 15, 2024', description: 'Free to Pro Upgrade', amount: '$20.00', status: 'Paid' as const },
  { id: 'INV-005', date: 'Sep 30, 2024', description: 'Pro Plan - Monthly', amount: '$20.00', status: 'Paid' as const },
];

export function BillingPage() {
  const currentPlanId = 'pro';

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-4 md:p-8">
      {/* Current Plan Banner */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="relative overflow-hidden rounded-2xl p-6 md:p-8"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-accent/10" />
        <div className="absolute inset-0 border border-primary/20 rounded-2xl pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-white">
                You&apos;re on the <span className="gradient-text">Pro</span> plan
              </h2>
            </div>
            <p className="text-sm text-white/50 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              Next billing date: Feb 15, 2025
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-2 flex-shrink-0">
            Manage Subscription
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      {/* Usage Section */}
      <GlassCard>
        <SectionHeading>
          <Zap className="h-5 w-5 text-primary" />
          Usage This Month
        </SectionHeading>
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
          {[
            {
              label: 'Messages',
              used: 847,
              total: Infinity,
              display: '847 / Unlimited',
              color: 'bg-primary',
            },
            {
              label: 'Tokens Used',
              used: 342000,
              total: Infinity,
              display: '342K / Unlimited',
              color: 'bg-accent',
            },
            {
              label: 'File Uploads',
              used: 24,
              total: 50,
              display: '24 / 50',
              color: 'bg-success',
            },
          ].map((item, i) => {
            const progressPercent = item.total === Infinity ? 100 : (item.used / item.total) * 100;
            return (
              <motion.div key={i} variants={staggerItem}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/70">{item.label}</span>
                  <span className="text-sm text-white/50 font-mono">{item.display}</span>
                </div>
                <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: 'easeOut' }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </GlassCard>

      {/* Plans Comparison */}
      <div>
        <motion.h2
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="text-lg font-semibold text-white mb-4"
        >
          Plans
        </motion.h2>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {PRICING_PLANS.map((plan) => {
            const isCurrent = plan.id === currentPlanId;
            return (
              <motion.div
                key={plan.id}
                variants={staggerItem}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl border p-6 transition-all ${
                  isCurrent
                    ? 'bg-primary/10 border-primary/30 glow-primary-sm'
                    : 'bg-white/[0.05] border-white/[0.08] hover:bg-white/[0.08]'
                }`}
              >
                {plan.isPopular && !isCurrent && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-[10px] font-semibold">
                    Most Popular
                  </Badge>
                )}
                {isCurrent && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary/80 text-white text-[10px] font-semibold">
                    Current Plan
                  </Badge>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">
                      {plan.price === 0 ? 'Free' : `$${plan.price}`}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-sm text-white/40">/month</span>
                    )}
                  </div>
                </div>
                <Separator className="bg-white/[0.06] mb-6" />
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-white/60">
                      <CheckCircle className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {isCurrent ? (
                  <Button
                    className="w-full rounded-xl bg-white/[0.06] text-white/50 cursor-default"
                    variant="ghost"
                    disabled
                  >
                    Current Plan
                  </Button>
                ) : plan.price > SAMPLE_USER.role && plan.id === 'enterprise' ? (
                  <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white">
                    Upgrade
                  </Button>
                ) : plan.price < PRICING_PLANS.find((p) => p.id === currentPlanId)!.price ? (
                  <Button
                    variant="outline"
                    className="w-full rounded-xl border-white/10 text-white/60 hover:text-white hover:bg-white/[0.06]"
                  >
                    Downgrade
                  </Button>
                ) : (
                  <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white">
                    Upgrade
                  </Button>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Invoice History */}
      <GlassCard>
        <SectionHeading>
          <FileText className="h-5 w-5 text-primary" />
          Invoice History
        </SectionHeading>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left py-3 px-4 text-white/40 font-medium">Date</th>
                <th className="text-left py-3 px-4 text-white/40 font-medium">Description</th>
                <th className="text-left py-3 px-4 text-white/40 font-medium">Amount</th>
                <th className="text-left py-3 px-4 text-white/40 font-medium">Status</th>
                <th className="text-right py-3 px-4 text-white/40 font-medium">Download</th>
              </tr>
            </thead>
            <motion.tbody variants={staggerContainer} initial="hidden" animate="visible">
              {INVOICES.map((invoice, i) => (
                <motion.tr
                  key={invoice.id}
                  variants={staggerItem}
                  className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-3.5 px-4 text-white/60">{invoice.date}</td>
                  <td className="py-3.5 px-4 text-white/80">{invoice.description}</td>
                  <td className="py-3.5 px-4 text-white/80 font-mono">{invoice.amount}</td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant="outline"
                      className={
                        invoice.status === 'Paid'
                          ? 'text-success border-success/30 bg-success/5 text-xs'
                          : 'text-warning border-warning/30 bg-warning/5 text-xs'
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white/40 hover:text-white hover:bg-white/[0.06] rounded-lg"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  NOTIFICATIONS PAGE
// ═══════════════════════════════════════════════════════════════════════

type NotificationFilter = 'all' | 'unread' | 'mentions' | 'system';

export function NotificationsPage() {
  const { notifications: storeNotifications, markNotificationRead, markAllNotificationsRead } =
    useAppStore();
  const notifications = storeNotifications.length > 0 ? storeNotifications : SAMPLE_NOTIFICATIONS;
  const [filter, setFilter] = useState<NotificationFilter>('all');

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.isRead;
    if (filter === 'mentions') return n.type === 'info';
    if (filter === 'system') return n.type === 'warning' || n.type === 'error';
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filters: { id: NotificationFilter; label: string; count?: number }[] = [
    { id: 'all', label: 'All', count: notifications.length },
    { id: 'unread', label: 'Unread', count: unreadCount },
    { id: 'mentions', label: 'Mentions' },
    { id: 'system', label: 'System' },
  ];

  function formatTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 p-4 md:p-8">
      {/* Header */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Notifications</h1>
          <p className="text-sm text-white/50">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={markAllNotificationsRead}
            className="rounded-xl border-white/10 text-white/60 hover:text-white hover:bg-white/[0.06] gap-2"
          >
            <CheckCheck className="h-4 w-4" />
            Mark all as read
          </Button>
        )}
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              filter === f.id
                ? 'bg-primary/20 text-primary border border-primary/30'
                : 'bg-white/[0.04] text-white/50 border border-white/[0.06] hover:bg-white/[0.08]'
            }`}
          >
            {f.label}
            {f.count !== undefined && (
              <span
                className={`text-xs px-1.5 py-0.5 rounded-md ${
                  filter === f.id ? 'bg-primary/20 text-primary' : 'bg-white/[0.06] text-white/30'
                }`}
              >
                {f.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <AnimatePresence mode="wait">
        {filteredNotifications.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-20 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
          >
            <div className="w-16 h-16 rounded-2xl bg-success/10 flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">All caught up!</h3>
            <p className="text-sm text-white/40">You have no notifications right now.</p>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            {filteredNotifications.map((notification) => (
              <motion.div
                key={notification.id}
                variants={staggerItem}
                layout
                onClick={() => {
                  if (!notification.isRead) markNotificationRead(notification.id);
                }}
                className={`relative flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all hover:bg-white/[0.06] ${
                  !notification.isRead
                    ? `bg-white/[0.05] border-l-2 ${getNotificationBorderColor(notification.type)}`
                    : 'bg-white/[0.03] border-white/[0.06]'
                }`}
              >
                {/* Unread dot */}
                {!notification.isRead && (
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary pulse-glow" />
                )}

                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${
                    notification.type === 'success'
                      ? 'bg-success/10'
                      : notification.type === 'warning'
                        ? 'bg-warning/10'
                        : notification.type === 'error'
                          ? 'bg-destructive/10'
                          : 'bg-accent/10'
                  }`}
                >
                  {getNotificationIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4
                      className={`text-sm font-semibold ${
                        notification.isRead ? 'text-white/70' : 'text-white'
                      }`}
                    >
                      {notification.title}
                    </h4>
                    <span className="text-xs text-white/30 whitespace-nowrap flex-shrink-0">
                      {formatTimeAgo(notification.createdAt)}
                    </span>
                  </div>
                  <p
                    className={`text-sm mt-0.5 leading-relaxed ${
                      notification.isRead ? 'text-white/40' : 'text-white/60'
                    }`}
                  >
                    {notification.message}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}