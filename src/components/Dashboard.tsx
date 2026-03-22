import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from 'recharts';
import { motion } from 'motion/react';
import { TrendingUp, Users, AlertTriangle, CheckCircle } from 'lucide-react';

const data = [
  { name: 'Region A', risk: 45, population: 1200 },
  { name: 'Region B', risk: 78, population: 850 },
  { name: 'Region C', risk: 32, population: 2100 },
  { name: 'Region D', risk: 65, population: 1500 },
  { name: 'Region E', risk: 88, population: 600 },
];

const trendData = [
  { month: 'Jan', cases: 400 },
  { month: 'Feb', cases: 380 },
  { month: 'Mar', cases: 420 },
  { month: 'Apr', cases: 350 },
  { month: 'May', cases: 310 },
  { month: 'Jun', cases: 280 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-5xl font-serif mb-4">Community Dashboard</h1>
        <p className="text-slate-500">Real-time monitoring of malnutrition trends and resource distribution across regions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Assessed', value: '5,240', icon: Users, color: 'bg-blue-500' },
          { label: 'High Risk Cases', value: '1,120', icon: AlertTriangle, color: 'bg-brand-accent' },
          { label: 'Interventions Active', value: '842', icon: Activity, color: 'bg-emerald-500' },
          { label: 'Recovery Rate', value: '74%', icon: TrendingUp, color: 'bg-indigo-500' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 flex items-center gap-4"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center text-white`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">{stat.label}</p>
              <p className="text-2xl font-serif font-bold">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-8"
        >
          <h3 className="text-xl font-serif mb-8">Risk Index by Region</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="risk" fill="#FF6321" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-8"
        >
          <h3 className="text-xl font-serif mb-8">Malnutrition Trends (6 Months)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5A5A40" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#5A5A40" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="cases" stroke="#5A5A40" fillOpacity={1} fill="url(#colorCases)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

import { Activity } from 'lucide-react';
