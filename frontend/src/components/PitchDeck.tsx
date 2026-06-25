import { Presentation, Download, Maximize2, PlayCircle } from 'lucide-react';

const PitchDeck = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 custom-scrollbar flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white">
        <div>
          <h1 className="text-2xl font-bold text-[#1a2942] flex items-center">
            <Presentation size={24} className="mr-3 text-[#c8a97e]" />
            प्रोजेक्ट प्रेजेंटेशन (Pitch Deck)
          </h1>
          <p className="text-gray-500 text-sm mt-1">UP Police Duty Deployment Management System - Smart India Hackathon Presentation</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
            <Download size={16} className="mr-2" />
            PDF डाउनलोड
          </button>
          <button className="flex items-center px-4 py-2 bg-[#1a2942] text-white rounded-lg text-sm font-bold hover:bg-[#2d3f5b] transition-colors shadow-sm">
            <PlayCircle size={16} className="mr-2 text-[#c8a97e]" />
            स्लाइड शो शुरू करें (Start)
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 flex items-center justify-center">
        <div className="w-full max-w-5xl bg-white aspect-video rounded-xl shadow-lg border border-gray-200 overflow-hidden relative group">
          {/* Simulated Slide Content */}
          <div className="absolute inset-0 bg-[#1a2942] flex flex-col items-center justify-center p-12 text-center relative overflow-hidden">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#c8a97e]/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>
            
            {/* Slide Title */}
            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/e/ef/Uttar_Pradesh_Police_Emblem.png/150px-Uttar_Pradesh_Police_Emblem.png" alt="UP Police" className="h-32 mb-8 opacity-90 filter drop-shadow-lg" />
            <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">DDMS</h1>
            <h2 className="text-2xl font-semibold text-[#c8a97e] mb-6">Duty Deployment Management System</h2>
            <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
              An AI-powered, real-time resource allocation and live tracking platform designed exclusively for the Uttar Pradesh Police Force.
            </p>
            
            <div className="mt-12 flex space-x-8 text-sm font-bold text-gray-400">
              <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></div>Smart India Hackathon</span>
              <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>Problem Statement 1735</span>
            </div>
          </div>

          {/* Controls Overlay on hover */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm p-4 transform translate-y-full group-hover:translate-y-0 transition-transform flex items-center justify-between text-white">
            <span className="text-sm font-medium">Slide 1 of 12</span>
            <div className="flex items-center space-x-6">
              <button className="hover:text-[#c8a97e] transition-colors">Previous</button>
              <button className="hover:text-[#c8a97e] transition-colors">Next</button>
            </div>
            <button className="hover:text-[#c8a97e] transition-colors"><Maximize2 size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PitchDeck;
