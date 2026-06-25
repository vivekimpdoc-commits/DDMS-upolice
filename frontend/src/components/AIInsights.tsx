import { Brain, TrendingUp, AlertTriangle, Shield } from 'lucide-react';

const AIInsights = () => {
  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50 custom-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-bold text-[#1a2942] flex items-center">
            <Brain size={24} className="mr-2 text-purple-600" />
            AI अंतर्दृष्टि (Predictive AI Insights)
          </h1>
          <p className="text-gray-500 text-sm mt-1">मशीन लर्निंग आधारित अपराध और गश्त विश्लेषण</p>
        </div>
        <div className="flex items-center bg-purple-50 text-purple-700 px-4 py-2 rounded-lg border border-purple-100 font-bold text-sm">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          AI मॉडल सक्रिय (Active v4.2)
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Predictive Map / Heatmap (Simulated) */}
        <div className="bg-[#1a2942] rounded-xl border border-[#2d3f5b] shadow-sm p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500 opacity-20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-1000"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500 opacity-20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
          
          <h3 className="text-white font-bold mb-1 flex items-center relative z-10">
            <TrendingUp size={18} className="mr-2 text-red-400" />
            अपराध हॉटस्पॉट पूर्वानुमान (Crime Hotspot Prediction)
          </h3>
          <p className="text-gray-400 text-xs mb-6 relative z-10">अगले 48 घंटों में उच्च संभावना वाले क्षेत्र</p>

          <div className="space-y-4 relative z-10">
            <div className="bg-[#2d3f5b]/50 p-4 rounded-lg border border-[#3e5374]">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium text-sm">सिविल लाइंस क्षेत्र (Civil Lines)</span>
                <span className="text-red-400 font-bold text-sm">84% जोखिम</span>
              </div>
              <div className="w-full bg-[#1a2942] rounded-full h-1.5">
                <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '84%' }}></div>
              </div>
              <p className="text-xs text-gray-400 mt-2">सुझाव: रात 10 बजे से 2 बजे तक 2 अतिरिक्त गश्त इकाइयाँ तैनात करें।</p>
            </div>
            
            <div className="bg-[#2d3f5b]/50 p-4 rounded-lg border border-[#3e5374]">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium text-sm">रेलवे स्टेशन क्षेत्र (Railway Station)</span>
                <span className="text-orange-400 font-bold text-sm">62% जोखिम</span>
              </div>
              <div className="w-full bg-[#1a2942] rounded-full h-1.5">
                <div className="bg-orange-400 h-1.5 rounded-full" style={{ width: '62%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Resource Allocation */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col">
          <h3 className="text-[#1a2942] font-bold mb-1 flex items-center">
            <Shield size={18} className="mr-2 text-[#c8a97e]" />
            संसाधन अनुकूलन (Resource Optimization)
          </h3>
          <p className="text-gray-500 text-xs mb-6">AI द्वारा अनुशंसित बल वितरण</p>
          
          <div className="flex-1 flex flex-col justify-center items-center text-center">
            <div className="w-32 h-32 relative mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-100"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[#c8a97e]"
                  strokeWidth="3"
                  strokeDasharray="75, 100"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-2xl font-bold text-[#1a2942]">75%</span>
                <span className="text-[10px] text-gray-500 font-bold">EFFICIENCY</span>
              </div>
            </div>
            
            <p className="text-sm font-medium text-gray-700 mb-2">
              वर्तमान में आपके 25% अधिकारी कम संवेदनशील क्षेत्रों में तैनात हैं।
            </p>
            <button className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
              AI ऑटो-रीअसाइनमेंट लागू करें (Auto-Reassign) &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
