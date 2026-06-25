const AvailableOfficers = () => {
  const officers = [
    { name: 'प्रिया शर्मा (Priya Sharma)', role: 'निरीक्षक (Inspector)', shortCode: 'प' },
    { name: 'विक्रम यादव (Vikram Yadav)', role: 'आरक्षी (Constable)', shortCode: 'व' },
    { name: 'सुनीता देवी (Sunita Devi)', role: 'आरक्षी (Constable)', shortCode: 'स' },
  ];

  return (
    <div className="w-[320px] shrink-0 bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-sm">
      <h3 className="font-bold text-[#1a2942] mb-4 text-sm">
        उपलब्ध अधिकारी<br />
        <span className="text-gray-500 font-medium text-xs">(AVAILABLE OFFICERS)</span>
      </h3>
      
      <div className="space-y-3">
        {officers.map((officer, index) => (
          <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:border-[#c8a97e] hover:shadow-sm transition-all bg-gray-50/50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center font-bold text-gray-600 shrink-0">
                {officer.shortCode}
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-semibold text-sm text-[#334155]">{officer.name.split(' (')[0]}</span>
                <span className="text-[10px] text-gray-500">{officer.role.split(' (')[0]}</span>
                <span className="text-[10px] text-gray-400">({officer.role.split('(')[1]}</span>
              </div>
            </div>
            
            <button className="flex flex-col items-center justify-center w-14 h-10 border border-[#c8a97e] text-[#c8a97e] rounded hover:bg-[#c8a97e] hover:text-white transition-colors bg-white">
              <span className="text-xs font-semibold">चुनें</span>
              <span className="text-[9px]">(Select)</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvailableOfficers;
