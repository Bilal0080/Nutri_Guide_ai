import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Info, Navigation, Phone, Clock, ListChecks } from 'lucide-react';

export const ResourceMap: React.FC = () => {
  // Mock data for resource points
  const points = [
    { 
      id: 1, x: '20%', y: '30%', type: 'Health Center', status: 'High Demand',
      contact: '+1-234-567-8901', hours: '08:00 - 18:00',
      services: ['Pediatric Care', 'Vaccinations', 'Nutrition Screening']
    },
    { 
      id: 2, x: '45%', y: '60%', type: 'Food Bank', status: 'Optimal',
      contact: '+1-234-567-8902', hours: '09:00 - 17:00',
      services: ['Dry Goods', 'Fresh Produce', 'Emergency Kits']
    },
    { 
      id: 3, x: '70%', y: '25%', type: 'Mobile Clinic', status: 'Low Stock',
      contact: '+1-234-567-8903', hours: '10:00 - 16:00',
      services: ['Remote Screening', 'Supplement Distribution']
    },
    { 
      id: 4, x: '35%', y: '15%', type: 'Community Kitchen', status: 'High Demand',
      contact: '+1-234-567-8904', hours: '11:00 - 14:00',
      services: ['Hot Meals', 'Cooking Workshops']
    },
    { 
      id: 5, x: '60%', y: '75%', type: 'Health Center', status: 'Optimal',
      contact: '+1-234-567-8905', hours: '24/7',
      services: ['Emergency Care', 'Maternal Health', 'Nutrition Counseling']
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-5xl font-serif mb-4">Resource Map</h1>
        <p className="text-slate-500">Geospatial visualization of health facilities and critical resource availability.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card h-[600px] relative overflow-hidden bg-slate-50">
          {/* Mock Map Background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#5A5A40 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          </div>
          
          {/* Resource Points */}
          {points.map((p) => (
            <motion.div
              key={p.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: p.id * 0.1 }}
              className="absolute group cursor-pointer"
              style={{ left: p.x, top: p.y }}
            >
              <div className={`relative flex items-center justify-center`}>
                <div className={`absolute w-12 h-12 rounded-full animate-ping opacity-20 ${
                  p.status === 'High Demand' ? 'bg-red-500' : p.status === 'Low Stock' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}></div>
                <div className={`relative w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-125 ${
                  p.status === 'High Demand' ? 'bg-red-500' : p.status === 'Low Stock' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}>
                  <MapPin size={16} />
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                  <div className="glass-card p-4 shadow-xl space-y-3">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-1">{p.type}</p>
                      <p className="text-sm font-bold mb-1">{p.status}</p>
                    </div>
                    
                    <div className="space-y-1.5 border-t border-slate-100 pt-2">
                      <div className="flex items-center gap-2 text-[10px] text-slate-600">
                        <Phone size={10} className="text-brand-primary" />
                        <span>{p.contact}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-600">
                        <Clock size={10} className="text-brand-primary" />
                        <span>{p.hours}</span>
                      </div>
                      <div className="flex items-start gap-2 text-[10px] text-slate-600">
                        <ListChecks size={10} className="text-brand-primary mt-0.5" />
                        <span className="flex-1">{p.services.join(', ')}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[10px] text-slate-400 border-t border-slate-100 pt-2">
                      <Navigation size={10} />
                      <span>2.4km away</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Map Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white">+</button>
            <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white">-</button>
          </div>

          <div className="absolute top-6 left-6 glass-card px-4 py-2 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-xs font-medium">Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span className="text-xs font-medium">Warning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs font-medium">Stable</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-xl font-serif mb-4">Nearby Facilities</h3>
            <div className="space-y-4">
              {points.slice(0, 3).map((p) => (
                <div key={p.id} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white transition-colors cursor-pointer group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                    p.status === 'High Demand' ? 'bg-red-500' : 'bg-emerald-500'
                  }`}>
                    <MapPin size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{p.type} #{p.id}</p>
                    <p className="text-[10px] text-slate-500 mb-1">{p.status}</p>
                    <div className="flex flex-wrap gap-1">
                      {p.services.slice(0, 2).map((s, idx) => (
                        <span key={idx} className="text-[8px] bg-slate-100 px-1.5 py-0.5 rounded-full text-slate-600">
                          {s}
                        </span>
                      ))}
                      {p.services.length > 2 && <span className="text-[8px] text-slate-400">+{p.services.length - 2} more</span>}
                    </div>
                  </div>
                  <Info size={16} className="text-slate-300 group-hover:text-brand-primary" />
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 bg-brand-accent text-white">
            <h3 className="text-xl font-serif mb-2">Emergency Alert</h3>
            <p className="text-sm text-white/80 mb-4">
              Region B is reporting a 15% increase in high-risk cases. Mobile Clinic #3 redirected.
            </p>
            <button className="w-full py-3 bg-white text-brand-accent rounded-xl text-sm font-bold">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
