import React from 'react';
import { Shield, Activity, BookOpen, MapPin } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'assess', label: 'Risk Assessment', icon: Shield },
    { id: 'dashboard', label: 'Community Dashboard', icon: Activity },
    { id: 'education', label: 'Education Hub', icon: BookOpen },
    { id: 'map', label: 'Resource Map', icon: MapPin },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-6 py-4">
      <nav className="max-w-7xl mx-auto glass-card px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('assess')}>
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white">
            <Shield size={24} />
          </div>
          <span className="text-xl font-serif font-semibold tracking-tight">NutriGuard AI</span>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium ${
                activeTab === item.id
                  ? 'bg-brand-primary text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden sm:block text-xs font-mono uppercase tracking-widest text-slate-400">
            v1.0.4-beta
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-200 border border-white overflow-hidden">
            <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
          </div>
        </div>
      </nav>
    </header>
  );
};
