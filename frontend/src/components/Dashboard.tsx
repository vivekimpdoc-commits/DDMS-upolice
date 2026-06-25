import { useState, useEffect } from 'react';
import { Users, FileText, CheckCircle, Clock } from 'lucide-react';
import { useHierarchy } from '../context/HierarchyContext';

const Dashboard = () => {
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
      <div className="flex items-start justify-between mb-8 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-[#1a2942]">डैशबोर्ड (Overview)</h1>
          <p className="text-gray-500 text-sm mt-1">जिले के सभी कार्यों और अधिकारियों का सारांश.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl border border-[#e2e8f0] shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500">कुल अधिकारी (OFFICERS)</p>
            <p className="text-2xl font-bold text-[#1a2942]">4</p>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-[#e2e8f0] shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500">कुल कार्य (TOTAL DUTIES)</p>
            <p className="text-2xl font-bold text-[#1a2942]">{duties.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#e2e8f0] shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500">सक्रिय (ACTIVE)</p>
            <p className="text-2xl font-bold text-[#1a2942]">{duties.filter(d => d.status === 'ASSIGNED').length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#e2e8f0] shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500">लंबित (PENDING)</p>
            <p className="text-2xl font-bold text-[#1a2942]">0</p>
          </div>
        </div>
      </div>

      {/* Duties Table */}
      <div className="bg-white border border-[#e2e8f0] rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-lg font-bold text-[#1a2942]">हाल ही में आवंटित कार्य (Recent Duties)</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-xs font-bold text-gray-500">
                <th className="p-4 py-3">ड्यूटी शीर्षक (TITLE)</th>
                <th className="p-4 py-3">अधिकारी (OFFICER)</th>
                <th className="p-4 py-3">प्राथमिकता (PRIORITY)</th>
                <th className="p-4 py-3">पता (LOCATION)</th>
                <th className="p-4 py-3">स्थिति (STATUS)</th>
              </tr>
            </thead>
            <tbody>
              {duties.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">
                    कोई ड्यूटी नहीं मिली। (No duties found.)
                  </td>
                </tr>
              ) : (
                duties.map(duty => (
                  <tr key={duty.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-[#1a2942] text-sm">{duty.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{duty.dueDate}</p>
                    </td>
                    <td className="p-4">
                      <p className="font-medium text-sm text-[#1a2942]">{duty.officerName}</p>
                      <p className="text-xs text-gray-500">{duty.officerRole}</p>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        duty.priority.includes('उच्च') ? 'bg-red-50 text-red-700 border border-red-100' :
                        duty.priority.includes('मध्यम') ? 'bg-orange-50 text-orange-700 border border-orange-100' :
                        'bg-blue-50 text-blue-700 border border-blue-100'
                      }`}>
                        {duty.priority}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-600 truncate max-w-[150px]">
                      {duty.address || 'N/A'}
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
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
    </div>
  );
};

export default Dashboard;
