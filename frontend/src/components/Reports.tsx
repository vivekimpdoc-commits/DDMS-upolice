import { useState, useEffect } from 'react';
import { Download, Filter, FileText, Search } from 'lucide-react';
import { useHierarchy } from '../context/HierarchyContext';

const Reports = () => {
  const [duties, setDuties] = useState<any[]>([]);
  const { hierarchy } = useHierarchy();

  useEffect(() => {
    const params = new URLSearchParams({ level: hierarchy.level, value: hierarchy.value });
    fetch(`http://localhost:3001/api/duties?${params.toString()}`)
      .then(res => res.json())
      .then(data => setDuties(data))
      .catch(console.error);
  }, [hierarchy]);

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50 custom-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#1a2942] flex items-center">
            <FileText size={24} className="mr-2 text-[#c8a97e]" />
            रिपोर्टिंग लॉग्स (Official Reports)
          </h1>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
            <Filter size={16} className="mr-2" />
            फ़िल्टर (Filter)
          </button>
          <button className="flex items-center px-4 py-2 bg-[#c8a97e] text-[#1a2942] rounded-lg text-sm font-bold hover:bg-[#d8b98e]">
            <Download size={16} className="mr-2" />
            PDF डाउनलोड करें
          </button>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500 font-bold mb-1">कुल आवंटित ड्यूटी</p>
          <h3 className="text-2xl font-bold text-[#1a2942]">{duties.length}</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500 font-bold mb-1">पूर्ण ड्यूटी (Completed)</p>
          <h3 className="text-2xl font-bold text-emerald-600">0</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500 font-bold mb-1">सक्रिय ड्यूटी (Active)</p>
          <h3 className="text-2xl font-bold text-blue-600">{duties.length}</h3>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-[#f8fafc] flex justify-between items-center">
          <div className="relative">
            <input 
              type="text" 
              placeholder="खोजें (Search records...)"
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c8a97e] w-64"
            />
            <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
          </div>
        </div>
        <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-xs font-bold text-gray-500 bg-gray-50/50">
                <th className="p-4 py-3">REF ID</th>
                <th className="p-4 py-3">ड्यूटी विवरण (DETAILS)</th>
                <th className="p-4 py-3">अधिकारी (OFFICER)</th>
                <th className="p-4 py-3">अंक (POINTS)</th>
                <th className="p-4 py-3">स्थिति (STATUS)</th>
              </tr>
            </thead>
            <tbody>
              {duties.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">कोई डेटा नहीं मिला।</td>
                </tr>
              ) : (
                duties.map(duty => (
                  <tr key={duty.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="p-4 text-xs font-mono text-gray-500">{duty.id.split('-')[0].toUpperCase()}</td>
                    <td className="p-4">
                      <p className="font-bold text-[#1a2942] text-sm">{duty.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{duty.dueDate} | {duty.address}</p>
                    </td>
                    <td className="p-4">
                      <p className="font-medium text-sm text-[#1a2942]">{duty.officerName}</p>
                      <p className="text-xs text-gray-500">{duty.officerRole}</p>
                    </td>
                    <td className="p-4 text-sm font-bold text-gray-600">{duty.points}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                        {duty.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
      </div>
    </div>
  );
};

export default Reports;
