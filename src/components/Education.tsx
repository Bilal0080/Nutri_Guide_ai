import React from 'react';
import { motion } from 'motion/react';
import { Book, Play, Download, ExternalLink } from 'lucide-react';

const resources = [
  {
    title: "Understanding Micronutrients",
    category: "Basics",
    description: "A guide to essential vitamins and minerals for child development.",
    image: "https://picsum.photos/seed/nutrition1/400/250",
    type: "Article"
  },
  {
    title: "Fortifying Local Crops",
    category: "Agriculture",
    description: "Simple techniques for biofortification at the community level.",
    image: "https://picsum.photos/seed/nutrition2/400/250",
    type: "Video"
  },
  {
    title: "Breastfeeding Best Practices",
    category: "Maternal Health",
    description: "Essential knowledge for new mothers in resource-limited areas.",
    image: "https://picsum.photos/seed/nutrition3/400/250",
    type: "Guide"
  },
  {
    title: "Community Kitchen Setup",
    category: "Intervention",
    description: "How to organize and run a sustainable community meal program.",
    image: "https://picsum.photos/seed/nutrition4/400/250",
    type: "PDF"
  }
];

export const Education: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl font-serif mb-4">Education Hub</h1>
          <p className="text-slate-500 max-w-xl">
            Access culturally relevant educational materials designed for community health workers and families.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-6 py-2 rounded-full border border-slate-200 text-sm font-medium hover:bg-white transition-all">
            All Topics
          </button>
          <button className="px-6 py-2 rounded-full bg-brand-primary text-white text-sm font-medium">
            Newest
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {resources.map((res, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="group glass-card overflow-hidden flex flex-col"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={res.image} 
                alt={res.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-mono uppercase tracking-widest">
                {res.category}
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-brand-accent mb-2">
                {res.type === 'Video' ? <Play size={14} /> : <Book size={14} />}
                <span className="text-[10px] font-mono uppercase tracking-widest">{res.type}</span>
              </div>
              <h3 className="text-xl font-serif mb-3 group-hover:text-brand-primary transition-colors">{res.title}</h3>
              <p className="text-sm text-slate-500 mb-6 flex-1">{res.description}</p>
              <button className="w-full py-3 rounded-2xl border border-slate-100 flex items-center justify-center gap-2 text-sm font-medium hover:bg-slate-50 transition-all">
                {res.type === 'PDF' ? <Download size={16} /> : <ExternalLink size={16} />}
                View Resource
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 p-12 glass-card bg-brand-primary text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl font-serif mb-6">Need a custom training module?</h2>
          <p className="text-white/80 mb-8">
            Our AI can generate localized educational content based on your specific regional challenges and cultural dietary preferences.
          </p>
          <button className="bg-white text-brand-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-all">
            Generate Localized Content
          </button>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
          <Book size={400} className="rotate-12 translate-x-20 -translate-y-20" />
        </div>
      </div>
    </div>
  );
};
