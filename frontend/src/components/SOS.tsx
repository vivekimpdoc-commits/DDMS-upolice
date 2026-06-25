import { AlertOctagon, Phone, MapPin, Video, Radio } from 'lucide-react';

const SOS = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-900 custom-scrollbar flex flex-col relative h-full">
      {/* Background animated alert pulse */}
      <div className="absolute inset-0 bg-red-900/10 pointer-events-none">
        <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
      </div>
      
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-800 relative z-10 bg-gray-900/50 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-bold text-red-500 flex items-center tracking-wide uppercase">
            <AlertOctagon size={28} className="mr-3 animate-pulse" />
            आपातकालीन नियंत्रण (ACTIVE SOS ALERTS)
          </h1>
          <p className="text-gray-400 text-sm mt-1">Live critical incident management dashboard.</p>
        </div>
        <div className="flex items-center bg-red-900/50 text-red-400 px-6 py-3 rounded-xl border border-red-500/30 font-bold text-lg shadow-[0_0_15px_rgba(239,68,68,0.2)]">
          1 ACTIVE INCIDENT
        </div>
      </div>

      {/* Main Alert Content */}
      <div className="p-6 flex-1 relative z-10">
        <div className="bg-gray-800/80 border border-red-500/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
          {/* Top red bar indicator */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-red-500"></div>
          
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-red-900/50 rounded-full flex items-center justify-center border-2 border-red-500/50">
                <span className="text-2xl font-bold text-red-500">व</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">विक्रम यादव (Vikram Yadav)</h2>
                <p className="text-gray-400 text-sm mt-0.5">आरक्षी (Constable) | PNO-8237192</p>
                <div className="flex items-center mt-2 space-x-3">
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center">
                    <Radio size={12} className="mr-1 animate-pulse" /> SIGNAL LOST
                  </span>
                  <span className="text-gray-400 text-xs flex items-center">
                    <MapPin size={12} className="mr-1" /> Civil Lines, Bareilly
                  </span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-red-400 font-bold text-xl animate-pulse">00:04:23</p>
              <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">TIME SINCE ALERT</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Live Camera Feed (Simulated) */}
            <div className="col-span-2 bg-black rounded-xl border border-gray-700 h-64 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=2070&auto=format&fit=crop)' }}></div>
              <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded animate-pulse flex items-center">
                <Video size={12} className="mr-1" /> LIVE REC
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white/50 font-mono tracking-widest text-sm">CONNECTION POOR... RETRYING FEED</p>
              </div>
              {/* Overlay crosshair */}
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/10"></div>
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/10"></div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col space-y-4 justify-center">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-colors shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center justify-center text-lg">
                <AlertOctagon size={20} className="mr-2" />
                DISPATCH BACKUP (3 UNITS)
              </button>
              <button className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center">
                <Phone size={20} className="mr-2" />
                ESTABLISH RADIO COMMS
              </button>
              <button className="w-full bg-transparent border-2 border-gray-600 hover:border-gray-500 text-gray-300 font-bold py-4 rounded-xl transition-colors">
                MARK AS FALSE ALARM
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SOS;
