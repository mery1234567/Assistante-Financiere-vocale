'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Dashboard from '@/components/Dashboard';
import Conversation from '@/components/Conversation';
import { Wallet, MessageCircle, LogOut, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

type Tab = 'dashboard' | 'conversation';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-violet-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render main content if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Subtle animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full mix-blend-screen filter blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-500/10 rounded-full mix-blend-screen filter blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-screen filter blur-3xl animate-float" style={{ animationDelay: '6s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        {/* User Info & Logout */}
        <div className="flex justify-end mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm border border-white/20">
              <User size={16} />
              <span className="font-medium">{user?.name || 'User'}</span>
            </div>
            <button
              onClick={logout}
              className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 border border-white/20 transition-all"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>

        {/* Header */}
        <header className="text-center mb-12 sm:mb-16 animate-slide-up">
          <div className="inline-block mb-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
              <span className="inline-block animate-float mr-3">🎙️</span>
              <span className="bg-gradient-to-r from-white via-indigo-100 to-violet-100 bg-clip-text text-transparent">
                FinCoach Voice
              </span>
            </h1>
          </div>
          <p className="text-white/90 text-lg sm:text-xl md:text-2xl font-medium mb-6 max-w-2xl mx-auto">
            Your Voice-Enabled Financial Assistant
          </p>
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/20 shadow-lg hover:bg-white/15 transition-all">
               Budget Tracking
            </span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/20 shadow-lg hover:bg-white/15 transition-all">
               Voice Enabled
            </span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/20 shadow-lg hover:bg-white/15 transition-all">
               Analytics
            </span>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="flex justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 flex-wrap animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`group flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-2xl font-semibold text-sm sm:text-base transition-all duration-300 ${
              activeTab === 'dashboard'
                ? 'bg-white text-indigo-600 shadow-2xl shadow-indigo-500/20 scale-105'
                : 'bg-white/10 backdrop-blur-md text-white/90 hover:bg-white/20 hover:text-white border border-white/20 hover:shadow-xl hover:scale-105'
            }`}
          >
            <Wallet size={20} className={activeTab === 'dashboard' ? 'text-indigo-600' : ''} />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => setActiveTab('conversation')}
            className={`group flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-2xl font-semibold text-sm sm:text-base transition-all duration-300 ${
              activeTab === 'conversation'
                ? 'bg-white text-indigo-600 shadow-2xl shadow-indigo-500/20 scale-105'
                : 'bg-white/10 backdrop-blur-md text-white/90 hover:bg-white/20 hover:text-white border border-white/20 hover:shadow-xl hover:scale-105'
            }`}
          >
            <MessageCircle size={20} className={activeTab === 'conversation' ? 'text-indigo-600' : ''} />
            <span>Conversation</span>
          </button>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <div className="glass rounded-3xl sm:rounded-[2rem] shadow-2xl p-6 sm:p-8 md:p-10 lg:p-12 backdrop-blur-xl border border-white/30">
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'conversation' && <Conversation />}
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 sm:mt-16 text-white/70 text-sm font-medium animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <p>© 2024 FinCoach Voice - Your Financial Assistant</p>
        </footer>
      </div>
    </div>
  );
}

