import { useState, useEffect } from 'react';
import { Phone, MapPin } from 'lucide-react';
import { useHierarchy } from '../context/HierarchyContext';

const Officials = () => {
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
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50 custom-scrollbar">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-500 tracking-wide uppercase">अधिकारी सूची (ACTIVE OFFICIALS)</h1>
        </div>
        <div>
          <span className="font-bold text-[#c8a97e]">{officers.length} कुल कर्मी</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-6">
        {officers.map(officer => (
          <div key={officer.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="flex space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-[#1a2942] font-bold shrink-0">
                    {officer.shortCode}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a2942] text-[15px] leading-tight">
                      {officer.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {officer.role} | {officer.pno}
                    </p>
                  </div>
                </div>
                <div className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                  officer.status === 'ड्यूटी पर' 
                    ? 'bg-gray-100 text-gray-700' 
                    : 'bg-emerald-50 text-emerald-600'
                }`}>
                  {officer.status}
                </div>
              </div>

              <div className="space-y-2 mt-6">
                <div className="flex items-center space-x-2 text-gray-500">
                  <Phone size={14} />
                  <span className="text-sm font-medium">{officer.phone}</span>
                </div>
                <div className="flex items-start space-x-2 text-gray-500">
                  <MapPin size={14} className="mt-0.5 shrink-0" />
                  <span className="text-xs tracking-wide">
                    Lat: {officer.lat}, Lng: {officer.lng}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-100 p-4 flex items-center justify-between bg-white mt-auto">
              <div>
                <p className="text-xs text-gray-500">हाल का स्थान: {officer.location}</p>
              </div>
              <button className="text-xs font-bold text-[#c8a97e] hover:text-[#d8b98e] transition-colors">
                वायरलेस भेजें (Send Alert)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Officials;
