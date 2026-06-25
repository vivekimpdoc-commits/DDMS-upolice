import { useState, useEffect } from 'react';
import { MapPin, Navigation, Radio, Activity } from 'lucide-react';
import { useHierarchy } from '../context/HierarchyContext';

const LiveMap = () => {
  const [officers, setOfficers] = useState<any[]>([]);
  const { hierarchy } = useHierarchy();

  useEffect(() => {
    const params = new URLSearchParams({ level: hierarchy.level, value: hierarchy.value });
    fetch(`http://localhost:3001/api/officers?${params.toString()}`)
      .then(res => res.json())
      .then(data => setOfficers(data))
      .catch(console.error);
  }, [hierarchy]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="flex-none p-6 border-b border-gray-200 bg-white shadow-sm z-10">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-[#1a2942]">लाइव ट्रैकिंग (Live Operations Map)</h1>
            <p className="text-gray-500 text-sm mt-1">Real-time GPS tracking of all active units and incidents.</p>
          </div>
          <div className="flex space-x-3">
            <div className="flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100 text-sm font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Live GPS Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Map Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* The Map (Simulated) */}
        <div className="flex-1 relative bg-[#e5e9f0] overflow-hidden group">
          {/* Simulated Map Background Grid */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
            backgroundImage: `linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Simulated Roads */}
          <div className="absolute top-1/3 left-0 right-0 h-4 bg-white/60 transform -rotate-12 blur-[1px]"></div>
          <div className="absolute top-0 bottom-0 left-1/2 w-6 bg-white/60 transform rotate-12 blur-[1px]"></div>
          <div className="absolute top-1/2 left-0 right-0 h-3 bg-white/60 transform rotate-6 blur-[1px]"></div>

          {/* Markers */}
          {officers.map((officer, idx) => {
            // Generate some random consistent positions based on index for the demo
            const topPos = 20 + (idx * 17) % 60;
            const leftPos = 20 + (idx * 23) % 60;
            
            return (
              <div key={officer.id} className="absolute transition-all duration-1000 ease-in-out" style={{ top: `${topPos}%`, left: `${leftPos}%` }}>
                <div className="relative group cursor-pointer">
                  {/* Pulse effect for Active */}
                  {officer.status === 'ड्यूटी पर' && (
                    <div className="absolute -inset-2 bg-blue-500 rounded-full opacity-20 animate-ping"></div>
                  )}
                  {/* Pin */}
                  <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white ${
                    officer.status === 'ड्यूटी पर' ? 'bg-blue-600' : 'bg-emerald-500'
                  }`}>
                    <Navigation size={14} className="transform rotate-45" />
                  </div>
                  
                  {/* Hover Card */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    <div className="p-3">
                      <p className="font-bold text-[#1a2942] text-sm">{officer.name}</p>
                      <p className="text-xs text-gray-500">{officer.role}</p>
                      <div className="mt-2 pt-2 border-t border-gray-100 flex items-center text-xs text-gray-500">
                        <MapPin size={12} className="mr-1" />
                        {officer.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Sidebar - Live Feed */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.05)] z-10">
          <div className="p-4 border-b border-gray-100 bg-[#f8fafc]">
            <h2 className="font-bold text-[#1a2942] flex items-center">
              <Activity size={18} className="mr-2 text-[#c8a97e]" />
              लाइव अपडेट (Live Feed)
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {officers.map(officer => (
              <div key={officer.id} className="bg-gray-50 p-3 rounded-lg border border-gray-100 relative overflow-hidden">
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${officer.status === 'ड्यूटी पर' ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
                <p className="text-xs text-gray-400 mb-1">अभी (Just Now)</p>
                <p className="text-sm font-medium text-[#1a2942]">
                  {officer.name} की लोकेशन अपडेट हुई।
                </p>
                <div className="flex items-center text-xs text-gray-500 mt-2 bg-white px-2 py-1 rounded border border-gray-200 inline-flex">
                  <Radio size={12} className="mr-1 text-[#c8a97e]" />
                  {officer.lat}, {officer.lng}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMap;
