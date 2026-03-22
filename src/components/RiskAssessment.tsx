import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HealthData, RiskResult } from '../types';
import { analyzeMalnutritionRisk } from '../lib/gemini';
import { Loader2, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const RiskAssessment: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RiskResult | null>(null);
  const [formData, setFormData] = useState<HealthData>({
    age: 0,
    weight: 0,
    height: 0,
    gender: 'male',
    location: '',
    dietaryHabits: '',
    symptoms: [],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await analyzeMalnutritionRisk(formData);
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSymptom = (symptom: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  const commonSymptoms = [
    'Fatigue', 'Weight Loss', 'Dizziness', 'Poor Appetite', 
    'Swollen Ankles', 'Dry Skin', 'Brittle Hair', 'Irritability'
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-serif mb-4">Risk Assessment</h1>
        <p className="text-slate-500 max-w-xl mx-auto">
          Input health metrics to receive an AI-powered malnutrition risk analysis and personalized intervention plan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-400">Age (Years)</label>
                <input 
                  type="number" 
                  required
                  className="input-field"
                  onChange={e => setFormData({...formData, age: Number(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-400">Gender</label>
                <select 
                  className="input-field"
                  onChange={e => setFormData({...formData, gender: e.target.value as any})}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-400">Weight (kg)</label>
                <input 
                  type="number" 
                  step="0.1"
                  required
                  className="input-field"
                  onChange={e => setFormData({...formData, weight: Number(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-400">Height (cm)</label>
                <input 
                  type="number" 
                  required
                  className="input-field"
                  onChange={e => setFormData({...formData, height: Number(e.target.value)})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400">Location / Region</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Sub-Saharan Region A"
                className="input-field"
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400">Dietary Habits</label>
              <textarea 
                className="input-field min-h-[100px]"
                placeholder="Describe typical daily meals..."
                onChange={e => setFormData({...formData, dietaryHabits: e.target.value})}
              />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400">Symptoms</label>
              <div className="flex flex-wrap gap-2">
                {commonSymptoms.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleSymptom(s)}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                      formData.symptoms.includes(s)
                        ? 'bg-brand-accent text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Analyze Risk'}
            </button>
          </form>
        </motion.div>

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 glass-card border-dashed"
              >
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                  <Info size={32} />
                </div>
                <h3 className="text-xl font-serif mb-2">No Analysis Yet</h3>
                <p className="text-slate-400 text-sm">Fill out the form to generate a risk profile.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 glass-card"
              >
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-brand-primary rounded-full border-t-transparent animate-spin"></div>
                </div>
                <h3 className="text-xl font-serif mb-2">AI Processing...</h3>
                <p className="text-slate-400 text-sm">Evaluating metrics against global malnutrition models.</p>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className={`p-8 rounded-3xl text-white ${
                  result.riskLevel === 'high' ? 'bg-red-500' : 
                  result.riskLevel === 'moderate' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest opacity-80">Risk Level</span>
                      <h2 className="text-4xl font-serif capitalize">{result.riskLevel}</h2>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono uppercase tracking-widest opacity-80">Score</span>
                      <div className="text-4xl font-serif">{result.score}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${result.score}%` }}
                      className="h-full bg-white"
                    />
                  </div>
                </div>

                <div className="glass-card p-8 space-y-6">
                  <div>
                    <h3 className="flex items-center gap-2 font-serif text-xl mb-4">
                      <CheckCircle2 className="text-emerald-500" size={20} />
                      Recommendations
                    </h3>
                    <ul className="space-y-2">
                      {result.recommendations.map((r, i) => (
                        <li key={i} className="text-sm text-slate-600 flex gap-2">
                          <span className="text-brand-primary">•</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <h3 className="flex items-center gap-2 font-serif text-xl mb-4">
                      <AlertCircle className="text-brand-accent" size={20} />
                      Urgent Interventions
                    </h3>
                    <ul className="space-y-2">
                      {result.interventions.map((r, i) => (
                        <li key={i} className="text-sm text-slate-600 flex gap-2">
                          <span className="text-brand-accent">•</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
