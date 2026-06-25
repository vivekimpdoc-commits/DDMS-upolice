import { Users, UserCircle, PlusCircle, Navigation, Calendar, FileText, Brain, AlertOctagon, Settings, Presentation } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { icon: <Users size={18} />, label: 'डैशबोर्ड (Overview)', path: '/dashboard' },
    { icon: <UserCircle size={18} />, label: 'अधिकारी प्रबंधन (Officials)', path: '/officials' },
    { icon: <PlusCircle size={18} />, label: 'ड्यूटी आवंटित करें (Assign)', path: '/assign' },
    { icon: <Navigation size={18} />, label: 'लाइव ट्रैकिंग (Live Map)', path: '/map' },
    { icon: <Calendar size={18} />, label: 'ड्यूटी कैलेंडर (Calendar)', path: '/calendar' },
    { icon: <FileText size={18} />, label: 'रिपोर्टिंग लॉग्स (Reports)', path: '/reports' },
    { icon: <Brain size={18} />, label: 'AI अंतर्दृष्टि (AI Insights)', path: '/ai' },
    { icon: <AlertOctagon size={18} />, label: 'आपातकालीन नियंत्रण (SOS)', path: '/sos', badge: '1' },
    { icon: <Presentation size={18} />, label: 'प्रेजेंटेशन (Pitch Deck)', path: '/pitch-deck' },
    { icon: <Settings size={18} />, label: 'सेटिंग्स (Settings)', path: '/settings' },
  ];

  return (
    <aside className="w-[280px] bg-[#1a2942] text-white flex flex-col h-full border-r border-[#2d3f5b] rounded-tl-xl rounded-bl-xl overflow-hidden shrink-0 shadow-lg z-10">
      <div className="p-6 flex items-center space-x-3 mb-2">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1 shrink-0">
          <img src="https://upload.wikimedia.org/wikipedia/en/thumb/e/ef/Uttar_Pradesh_Police_Emblem.png/150px-Uttar_Pradesh_Police_Emblem.png" alt="UP Police Logo" className="w-full h-full object-contain" />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-sm tracking-wide text-white">प्रशासक नियंत्रक</span>
          <span className="text-xs text-[#c8a97e]">Bareilly Police DDMS v2.1</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar pb-6">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) => `w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              isActive 
                ? 'bg-[#c8a97e] text-[#1a2942] shadow-sm' 
                : 'text-gray-300 hover:bg-[#2d3f5b] hover:text-white'
            }`}
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center space-x-3">
                  <span className={`${isActive ? 'text-[#1a2942]' : 'text-gray-400'}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
