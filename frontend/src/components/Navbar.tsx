import { Shield, Layers, Presentation, ChevronDown } from 'lucide-react';
import { useHierarchy } from '../context/HierarchyContext';

const Navbar = () => {
  const { hierarchy, setHierarchy } = useHierarchy();

  return (
    <nav className="h-16 bg-[#1a2942] text-white flex items-center justify-between px-6 border-b border-[#2d3f5b] z-50">
      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-3">
          <Shield size={28} className="text-[#c8a97e]" />
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-lg tracking-wide uppercase">UP Police DDMS</span>
            <span className="text-[10px] text-gray-400">Dynamic Duty Management System</span>
          </div>
        </div>

        {/* Global Level Selector */}
        <div className="flex items-center bg-[#2d3f5b] rounded-lg px-3 py-1.5 border border-[#3e5374]">
          <span className="text-xs text-gray-400 mr-3 font-bold">VIEW LEVEL:</span>
          <select 
            className="bg-transparent text-white font-bold text-sm focus:outline-none cursor-pointer appearance-none pr-6 relative"
            value={`${hierarchy.level}|${hierarchy.value}`}
            onChange={(e) => {
              const [lvl, val] = e.target.value.split('|');
              setHierarchy({ level: lvl as any, value: val });
            }}
          >
            <option className="text-black" value="DGP HQ|UP">DGP HQ (Uttar Pradesh)</option>
            <option className="text-black" value="zone|Bareilly Zone">Zone: Bareilly Zone</option>
            <option className="text-black" value="zone|Lucknow Zone">Zone: Lucknow Zone</option>
            <option className="text-black" value="range|Bareilly Range">Range: Bareilly Range</option>
            <option className="text-black" value="district|Bareilly">District: Bareilly</option>
            <option className="text-black" value="thana|Kotwali">Thana: Kotwali</option>
            <option className="text-black" value="thana|Civil Lines">Thana: Civil Lines</option>
          </select>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="flex items-center space-x-2 bg-[#c8a97e] text-[#1a2942] px-4 py-1.5 rounded-md font-semibold text-sm transition-colors hover:bg-[#d8b98e]">
          <Layers size={16} />
          <span>सक्रिय प्रणाली (Live App)</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
