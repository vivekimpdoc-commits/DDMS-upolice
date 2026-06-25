import { useState, useEffect } from 'react';
import { Brain, TrendingUp, Shield, Activity, Zap, CheckCircle } from 'lucide-react';

const AIInsights = () => {
  const [typedSuggestion, setTypedSuggestion] = useState("");
  const fullSuggestion = "सुझाव: रात 10 बजे से 2 बजे तक 2 अतिरिक्त गश्त इकाइयाँ तैनात करें।";
  
  const [optimizationState, setOptimizationState] = useState<'idle' | 'processing' | 'optimized'>('idle');
  const [efficiency, setEfficiency] = useState(75);

  // Typing effect for the AI suggestion
  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i <= fullSuggestion.length) {
        setTypedSuggestion(fullSuggestion.slice(0, i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);
    return () => clearInterval(typingInterval);
  }, []);

  const handleOptimization = () => {
    if (optimizationState !== 'idle') return;
    
    setOptimizationState('processing');
    
    // Simulate AI processing time
    setTimeout(() => {
      setOptimizationState('optimized');
      
      // Animate efficiency meter from 75 to 98
      let currentEff = 75;
      const meterInterval = setInterval(() => {
        if (currentEff < 98) {
          currentEff += 1;
          setEfficiency(currentEff);
        } else {
          clearInterval(meterInterval);
        }
      }, 30);
    }, 2500);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-[#0a1120] custom-scrollbar text-white min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-indigo-900/50">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center">
            <Brain size={28} className="mr-3 text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.8)]" />
            AI अंतर्दृष्टि <span className="ml-2 text-indigo-400 font-normal">| Predictive Engine</span>
          </h1>
          <p className="text-indigo-200/60 text-sm mt-1 flex items-center">
            <Activity size={14} className="mr-1" /> रीयल-टाइम मशीन लर्निंग और गश्त विश्लेषण
          </p>
        </div>
        <div className="flex items-center bg-indigo-900/40 text-indigo-300 px-4 py-2 rounded-lg border border-indigo-500/30 font-bold text-sm shadow-[0_0_15px_rgba(79,70,229,0.2)]">
          <span className="relative flex h-2.5 w-2.5 mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
          AI मॉडल सक्रिय (System v4.2)
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Predictive Map / Heatmap */}
        <div className="bg-[#111c33] rounded-2xl border border-indigo-900/50 shadow-2xl p-6 relative overflow-hidden group">
          {/* AI Glowing Backgrounds */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-red-600 opacity-10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600 opacity-10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>
          
          {/* Scanning Line Animation */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50 animate-[scan_3s_ease-in-out_infinite]"></div>
          
          <h3 className="text-white font-bold mb-2 flex items-center relative z-10 text-lg">
            <TrendingUp size={20} className="mr-2 text-red-400" />
            अपराध हॉटस्पॉट पूर्वानुमान
          </h3>
          <p className="text-indigo-200/60 text-xs mb-6 relative z-10 font-medium">Prediction Window: Next 48 Hours</p>

          <div className="space-y-5 relative z-10">
            {/* High Risk Area */}
            <div className="bg-gray-900/60 p-5 rounded-xl border border-red-500/20 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-white font-bold text-sm flex items-center">
                  सिविल लाइंस क्षेत्र (Civil Lines)
                </span>
                <div className="flex items-center">
                  <span className="animate-pulse w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                  <span className="text-red-400 font-bold text-sm">84% जोखिम</span>
                </div>
              </div>
              <div className="w-full bg-[#0a1120] rounded-full h-2 mb-3 overflow-hidden border border-gray-800">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full relative" style={{ width: '84%' }}>
                   <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-[2px] animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
              <div className="bg-indigo-950/40 p-3 rounded-lg border border-indigo-900/50 flex items-start">
                 <Zap size={14} className="text-indigo-400 mt-0.5 mr-2 flex-shrink-0" />
                 <p className="text-xs text-indigo-200 font-mono tracking-tight min-h-[36px]">
                   {typedSuggestion}
                   <span className="inline-block w-1.5 h-3.5 bg-indigo-400 ml-1 animate-pulse align-middle"></span>
                 </p>
              </div>
            </div>
            
            {/* Medium Risk Area */}
            <div className="bg-gray-900/60 p-5 rounded-xl border border-orange-500/20 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-white font-bold text-sm">रेलवे स्टेशन क्षेत्र (Railway Station)</span>
                <span className="text-orange-400 font-bold text-sm">62% जोखिम</span>
              </div>
              <div className="w-full bg-[#0a1120] rounded-full h-2 overflow-hidden border border-gray-800">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full relative" style={{ width: '62%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Resource Allocation / Optimization */}
        <div className="bg-[#111c33] border border-indigo-900/50 rounded-2xl shadow-2xl p-6 flex flex-col relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-600 opacity-10 rounded-full blur-3xl"></div>
          
          <h3 className="text-white font-bold mb-2 flex items-center text-lg relative z-10">
            <Shield size={20} className="mr-2 text-blue-400" />
            संसाधन अनुकूलन (AI Optimization)
          </h3>
          <p className="text-indigo-200/60 text-xs mb-8 relative z-10">Automated Force Distribution</p>
          
          <div className="flex-1 flex flex-col justify-center items-center text-center relative z-10">
            
            {/* Circular Progress Meter */}
            <div className="w-40 h-40 relative mb-8">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-xl" viewBox="0 0 36 36">
                {/* Background Circle */}
                <path
                  className="text-gray-800"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                {/* Progress Circle */}
                <path
                  className={`${optimizationState === 'optimized' ? 'text-green-400' : 'text-blue-500'} transition-all duration-300`}
                  strokeWidth="3"
                  strokeDasharray={`${efficiency}, 100`}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className={`text-3xl font-bold ${optimizationState === 'optimized' ? 'text-green-400' : 'text-white'}`}>
                  {efficiency}%
                </span>
                <span className="text-[10px] text-indigo-300 font-bold tracking-widest mt-1">EFFICIENCY</span>
              </div>
            </div>
            
            <p className="text-sm font-medium text-indigo-200/80 mb-6 px-4">
              {optimizationState === 'optimized' 
                ? "बल वितरण सफलतापूर्वक अनुकूलित कर दिया गया है। (Force Optimized)" 
                : "वर्तमान में आपके 25% अधिकारी कम संवेदनशील क्षेत्रों में तैनात हैं।"}
            </p>
            
            <button 
              onClick={handleOptimization}
              disabled={optimizationState !== 'idle'}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center w-full max-w-xs
                ${optimizationState === 'idle' 
                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:scale-105' 
                  : optimizationState === 'processing'
                  ? 'bg-indigo-900 border border-indigo-500 text-indigo-300 cursor-not-allowed'
                  : 'bg-green-600/20 border border-green-500 text-green-400 cursor-default'}`}
            >
              {optimizationState === 'idle' && "AI ऑटो-रीअसाइनमेंट लागू करें ⚡"}
              {optimizationState === 'processing' && (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Optimization...
                </>
              )}
              {optimizationState === 'optimized' && (
                <><CheckCircle size={16} className="mr-2" /> System Optimized</>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Required custom CSS for new animations */}
      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
};

export default AIInsights;
