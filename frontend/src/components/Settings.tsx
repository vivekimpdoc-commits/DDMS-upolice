import { useState } from 'react';
import { Settings as SettingsIcon, User, Bell, Shield, Key, Map } from 'lucide-react';
import JurisdictionSelector from './JurisdictionSelector';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50 custom-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-[#1a2942] flex items-center">
            <SettingsIcon size={24} className="mr-3 text-[#c8a97e]" />
            सिस्टम सेटिंग्स (System Settings)
          </h1>
          <p className="text-gray-500 text-sm mt-1">Configure your administrative preferences and system access.</p>
        </div>
      </div>

      <div className="flex space-x-8">
        {/* Left Nav */}
        <div className="w-64 space-y-1">
          <button 
            onClick={() => setActiveTab('profile')} 
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-white border border-[#e2e8f0] shadow-sm font-bold text-[#1a2942]' : 'hover:bg-gray-100 text-gray-600'}`}>
            <User size={16} className={`mr-3 ${activeTab === 'profile' ? 'text-[#c8a97e]' : ''}`} />
            प्रोफ़ाइल (Profile)
          </button>
          <button 
            onClick={() => setActiveTab('jurisdiction')} 
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'jurisdiction' ? 'bg-white border border-[#e2e8f0] shadow-sm font-bold text-[#1a2942]' : 'hover:bg-gray-100 text-gray-600'}`}>
            <Map size={16} className={`mr-3 ${activeTab === 'jurisdiction' ? 'text-[#c8a97e]' : ''}`} />
            क्षेत्राधिकार (Jurisdiction)
          </button>
          <button className="w-full flex items-center px-4 py-3 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-600 transition-colors">
            <Bell size={16} className="mr-3" />
            सूचनाएं (Notifications)
          </button>
          <button className="w-full flex items-center px-4 py-3 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-600 transition-colors">
            <Shield size={16} className="mr-3" />
            सुरक्षा (Security)
          </button>
          <button className="w-full flex items-center px-4 py-3 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-600 transition-colors">
            <Key size={16} className="mr-3" />
            एक्सेस (Access Control)
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          
          {activeTab === 'profile' && (
            <>
              <h2 className="text-lg font-bold text-[#1a2942] mb-6">प्रोफ़ाइल जानकारी (Profile Information)</h2>
              <div className="space-y-6">
                <div className="flex items-center space-x-6">
                  <div className="w-24 h-24 bg-gray-100 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                    <User size={32} />
                  </div>
                  <div>
                    <button className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 mb-2">
                      फोटो बदलें (Change Photo)
                    </button>
                    <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2">पूरा नाम (FULL NAME)</label>
                    <input type="text" defaultValue="प्रशासक नियंत्रक (Admin Controller)" className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#c8a97e]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2">ईमेल (EMAIL ADDRESS)</label>
                    <input type="email" defaultValue="admin.bareilly@uppolice.gov.in" className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#c8a97e]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2">पद (DESIGNATION)</label>
                    <input type="text" defaultValue="System Administrator" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-500" disabled />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2">डिवीजन (DIVISION)</label>
                    <input type="text" defaultValue="Bareilly Zone" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-500" disabled />
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex justify-end space-x-3">
                  <button className="px-6 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50">
                    रद्द करें (Cancel)
                  </button>
                  <button className="px-6 py-2 bg-[#1a2942] text-white rounded-lg text-sm font-bold hover:bg-[#2d3f5b] transition-colors">
                    सेव करें (Save Changes)
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'jurisdiction' && (
            <>
              <h2 className="text-lg font-bold text-[#1a2942] mb-6">क्षेत्राधिकार सेटिंग्स (Jurisdiction Settings)</h2>
              <div className="max-w-xl mx-auto">
                <JurisdictionSelector />
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
