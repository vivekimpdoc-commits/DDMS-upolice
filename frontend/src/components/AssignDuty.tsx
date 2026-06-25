import { useState, useEffect } from 'react';
import { ChevronDown, CalendarIcon } from 'lucide-react';
import AvailableOfficers from './AvailableOfficers';

const AssignDuty = () => {
  const [officers, setOfficers] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    title: 'गश्त मार्ग विशेष गश्त - जून विशेष',
    officerId: '',
    description: '',
    priority: 'मध्यम (Medium)',
    points: '47',
    dueDate: '25-06-2026',
    latitude: '',
    longitude: '',
    address: ''
  });

  useEffect(() => {
    fetch('http://localhost:3001/api/officers')
      .then(res => res.json())
      .then(data => {
        setOfficers(data);
        if (data.length > 0) {
          setFormData(prev => ({ ...prev, officerId: data[0].id }));
        }
      })
      .catch(console.error);
  }, []);

  const handleSubmit = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/duties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert('ड्यूटी सफलतापूर्वक आवंटित की गई! (Duty successfully assigned!)');
      }
    } catch (e) {
      console.error(e);
      alert('Error assigning duty');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50 custom-scrollbar">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-[#1a2942]">कर्तव्य आवंटन केंद्र (Assign Duties)</h1>
          <p className="text-gray-500 text-sm mt-1">यू.पी. जिला पुलिस बल का संपूर्ण डिजिटल संचालन अवलोकन.</p>
        </div>
        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <span className="text-xs font-semibold text-gray-700">ऑनलाइन सिस्टम (ONLINE)</span>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Main Form Area */}
        <div className="flex-1 bg-white border border-[#e2e8f0] rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#1a2942] mb-6 border-b border-gray-100 pb-2">
            नया कर्तव्य आवंटन (NEW DUTY ASSIGNMENT)
          </h2>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Duty Title */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">ड्यूटी शीर्षक (DUTY TITLE)</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#c8a97e] focus:ring-1 focus:ring-[#c8a97e]"
                />
              </div>

              {/* Assign to Officer */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">अधिकारी नियुक्त करें (ASSIGN TO OFFICER)</label>
                <div className="relative">
                  <select 
                    value={formData.officerId}
                    onChange={e => setFormData({...formData, officerId: e.target.value})}
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm appearance-none focus:outline-none focus:border-[#c8a97e] focus:ring-1 focus:ring-[#c8a97e] bg-white">
                    {officers.map(off => (
                      <option key={off.id} value={off.id}>{off.name} ({off.role})</option>
                    ))}
                    {officers.length === 0 && <option>सुनीता देवी (Sunita Devi) (आरक्षी)</option>}
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">कर्तव्य विवरण (DESCRIPTION)</label>
              <textarea 
                rows={4}
                placeholder="ड्यूटी का पूरा विवरण लिखें..."
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#c8a97e] focus:ring-1 focus:ring-[#c8a97e] resize-none bg-gray-50/50"
              ></textarea>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {/* Priority */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">प्राथमिकता (PRIORITY)</label>
                <div className="relative">
                  <select 
                    value={formData.priority}
                    onChange={e => setFormData({...formData, priority: e.target.value})}
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm appearance-none focus:outline-none focus:border-[#c8a97e] bg-white">
                    <option>मध्यम (Medium)</option>
                    <option>उच्च (High)</option>
                    <option>निम्न (Low)</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Duty Points */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">कर्तव्य अंक (DUTY POINTS)</label>
                <input 
                  type="number" 
                  value={formData.points}
                  onChange={e => setFormData({...formData, points: e.target.value})}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#c8a97e] bg-gray-50/50"
                />
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">अंतिम तिथि (DUE DATE)</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={formData.dueDate}
                    onChange={e => setFormData({...formData, dueDate: e.target.value})}
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#c8a97e] bg-white"
                  />
                  <CalendarIcon size={16} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {/* Latitude */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">LATITUDE (अक्षांश)</label>
                <input 
                  type="text" 
                  placeholder="28.3670"
                  value={formData.latitude}
                  onChange={e => setFormData({...formData, latitude: e.target.value})}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#c8a97e] bg-gray-50/50"
                />
              </div>

              {/* Longitude */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">LONGITUDE (रेखांश)</label>
                <input 
                  type="text" 
                  placeholder="79.4304"
                  value={formData.longitude}
                  onChange={e => setFormData({...formData, longitude: e.target.value})}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#c8a97e] bg-gray-50/50"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">पता / क्षेत्र (ADDRESS)</label>
                <input 
                  type="text" 
                  placeholder="Bareilly City Area"
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#c8a97e] bg-gray-50/50"
                />
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button 
                onClick={handleSubmit}
                className="bg-[#c8a97e] text-[#1a2942] px-6 py-2 rounded-md font-bold text-sm hover:bg-[#d8b98e] transition-colors"
              >
                ड्यूटी असाइन करें (Submit)
              </button>
            </div>
            
          </div>
        </div>

        {/* Right Sidebar - Available Officers */}
        <AvailableOfficers />
      </div>
    </div>
  );
};

export default AssignDuty;
