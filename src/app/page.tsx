'use client';

import { useEffect, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { useAppStore } from '@/lib/store';
import { SAMPLE_CONVERSATIONS, SAMPLE_USER } from '@/constants';
import { CommandPalette } from '@/components/modals/command-palette';
import { Sidebar } from '@/components/sidebar/sidebar';
import { TopNav } from '@/components/navbar/top-nav';
import { RightDrawer } from '@/components/layout/right-drawer';

// Dynamic imports for code splitting
const LandingPage = dynamic(() => import('@/pages/landing-page'), { ssr: false });
const LoginPage = dynamic(() => import('@/pages/auth-pages').then(m => ({ default: m.LoginPage })), { ssr: false });
const RegisterPage = dynamic(() => import('@/pages/auth-pages').then(m => ({ default: m.RegisterPage })), { ssr: false });
const ForgotPasswordPage = dynamic(() => import('@/pages/auth-pages').then(m => ({ default: m.ForgotPasswordPage })), { ssr: false });
const VerifyEmailPage = dynamic(() => import('@/pages/auth-pages').then(m => ({ default: m.VerifyEmailPage })), { ssr: false });
const ChatPage = dynamic(() => import('@/pages/chat-page').then(m => ({ default: m.ChatPage })), { ssr: false });
const NewChatPage = dynamic(() => import('@/pages/chat-page').then(m => ({ default: m.NewChatPage })), { ssr: false });
const DashboardPage = dynamic(() => import('@/pages/dashboard-pages').then(m => ({ default: m.DashboardPage })), { ssr: false });
const ChatHistoryPage = dynamic(() => import('@/pages/dashboard-pages').then(m => ({ default: m.ChatHistoryPage })), { ssr: false });
const PromptLibraryPage = dynamic(() => import('@/pages/dashboard-pages').then(m => ({ default: m.PromptLibraryPage })), { ssr: false });
const FavoritesPage = dynamic(() => import('@/pages/dashboard-pages').then(m => ({ default: m.FavoritesPage })), { ssr: false });
const ArchivedPage = dynamic(() => import('@/pages/dashboard-pages').then(m => ({ default: m.ArchivedPage })), { ssr: false });
const ProfilePage = dynamic(() => import('@/pages/settings-pages').then(m => ({ default: m.ProfilePage })), { ssr: false });
const SettingsPage = dynamic(() => import('@/pages/settings-pages').then(m => ({ default: m.SettingsPage })), { ssr: false });
const BillingPage = dynamic(() => import('@/pages/settings-pages').then(m => ({ default: m.BillingPage })), { ssr: false });
const NotificationsPage = dynamic(() => import('@/pages/settings-pages').then(m => ({ default: m.NotificationsPage })), { ssr: false });
const NotFoundPage = dynamic(() => import('@/pages/not-found-page').then(m => ({ default: m.NotFoundPage })), { ssr: false });

function StoreInitializer({ children }: { children: ReactNode }) {
  const { conversations, addConversation, login, isAuthenticated } = useAppStore();

  useEffect(() => {
    if (conversations.length === 0) {
      SAMPLE_CONVERSATIONS.forEach((conv) => addConversation(conv));
    }
  }, [conversations.length, addConversation]);

  useEffect(() => {
    if (!isAuthenticated) {
      login(SAMPLE_USER);
    }
  }, [isAuthenticated, login]);

  return <>{children}</>;
}

function PageContent() {
  const { currentPage } = useAppStore();

  const isAuthPage = ['login', 'register', 'forgot-password', 'verify-email'].includes(currentPage);
  const isLanding = currentPage === 'landing';
  const isNotFound = currentPage === 'not-found';
  const isAppPage = !isAuthPage && !isLanding && !isNotFound;

  if (isLanding) {
    return <LandingPage />;
  }

  if (isNotFound) {
    return <NotFoundPage />;
  }

  if (isAuthPage) {
    switch (currentPage) {
      case 'login': return <LoginPage />;
      case 'register': return <RegisterPage />;
      case 'forgot-password': return <ForgotPasswordPage />;
      case 'verify-email': return <VerifyEmailPage />;
      default: return <LoginPage />;
    }
  }

  if (isAppPage) {
    let pageContent: ReactNode = null;

    switch (currentPage) {
      case 'dashboard': pageContent = <DashboardPage />; break;
      case 'new-chat': pageContent = <NewChatPage />; break;
      case 'chat': pageContent = <ChatPage />; break;
      case 'chat-history': pageContent = <ChatHistoryPage />; break;
      case 'prompt-library': pageContent = <PromptLibraryPage />; break;
      case 'favorites': pageContent = <FavoritesPage />; break;
      case 'archived': pageContent = <ArchivedPage />; break;
      case 'profile': pageContent = <ProfilePage />; break;
      case 'settings': pageContent = <SettingsPage />; break;
      case 'billing': pageContent = <BillingPage />; break;
      case 'notifications': pageContent = <NotificationsPage />; break;
      default: pageContent = <DashboardPage />; break;
    }

    return (
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 relative">
          <TopNav />
          <main className="flex-1 overflow-auto">
            {pageContent}
          </main>
        </div>
        <RightDrawer />
      </div>
    );
  }

  return null;
}

export default function Home() {
  return (
    <StoreInitializer>
      <PageContent />
      <CommandPalette />
    </StoreInitializer>
  );
}