import { useState, useEffect, type ChangeEvent } from 'react';
import { useHierarchy } from '../context/HierarchyContext';
import './JurisdictionSelector.css';

// Type for the hierarchy
type PoliceDataType = Record<string, Record<string, Record<string, Record<string, string[]>>>>;

type ContactDetails = {
  shoName: string;
  cugNumber: string;
} | null;

const JurisdictionSelector = () => {
  const { setHierarchy } = useHierarchy();
  
  const [policeData, setPoliceData] = useState<PoliceDataType>({});
  const [isLoading, setIsLoading] = useState(true);
  
  const [hq, setHq] = useState("DGP HQ");
  const [zone, setZone] = useState("");
  const [range, setRange] = useState("");
  const [district, setDistrict] = useState("");
  const [station, setStation] = useState("");
  
  const [contactDetails, setContactDetails] = useState<ContactDetails>(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/jurisdictions/hierarchy')
      .then(res => res.json())
      .then(data => {
        setPoliceData(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch jurisdictions", err);
        setIsLoading(false);
      });
  }, []);

  // Fetch contact details when a station is selected
  useEffect(() => {
    if (station && district && stations.includes(station)) {
      fetch(`http://localhost:3001/api/jurisdictions/details?station=${encodeURIComponent(station)}&district=${encodeURIComponent(district)}`)
        .then(res => res.ok ? res.json() : null)
        .then(data => {
          if (data) setContactDetails(data);
          else setContactDetails(null);
        })
        .catch(() => setContactDetails(null));
    } else {
      setContactDetails(null);
    }
  }, [station, district]);

  const zones = Object.keys(policeData[hq] || {});
  const ranges = zone ? Object.keys(policeData[hq]?.[zone] || {}) : [];
  const districts = range ? Object.keys(policeData[hq]?.[zone]?.[range] || {}) : [];
  const stations = district ? (policeData[hq]?.[zone]?.[range]?.[district] || []) : [];

  const handleZoneChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setZone(e.target.value);
    setRange("");
    setDistrict("");
    setStation("");
  };

  const handleRangeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setRange(e.target.value);
    setDistrict("");
    setStation("");
  };

  const handleDistrictChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDistrict(e.target.value);
    setStation("");
  };
  
  const handleStationChange = (e: ChangeEvent<HTMLInputElement>) => {
    setStation(e.target.value);
  };

  const handleSubmit = () => {
    if (!station || !stations.includes(station)) {
      alert("कृपया लिस्ट में से एक वैध पुलिस स्टेशन चुनें (Please select a valid Police Station from the list).");
      return;
    }
    
    // Update global hierarchy context
    setHierarchy({
      level: 'thana',
      value: station
    });
    
    alert(`क्षेत्राधिकार अपडेट हो गया (Jurisdiction Updated):\nस्टेशन: ${station}\nअब पूरा सिस्टम इस थाने के अनुसार डेटा दिखाएगा!`);
  };

  if (isLoading) {
    return (
      <div className="jurisdiction-container flex justify-center items-center h-[400px]">
        <div className="text-[#94a3b8] font-medium flex items-center gap-2">
          <svg className="animate-spin h-5 w-5 text-[#3b82f6]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          लोड हो रहा है... (Loading data)
        </div>
      </div>
    );
  }

  return (
    <div className="jurisdiction-container">
      <div className="jurisdiction-header">
        <h2>क्षेत्राधिकार चयन</h2>
        <p>Search & Select Jurisdiction to filter the app</p>
      </div>

      <div className="jurisdiction-form">
        <div className="j-form-group">
          <label>मुख्यालय (Headquarters)</label>
          <select value={hq} onChange={(e) => setHq(e.target.value)} disabled={zones.length === 0}>
            {Object.keys(policeData).length > 0 ? (
              Object.keys(policeData).map(h => <option key={h} value={h}>{h}</option>)
            ) : (
              <option value="DGP HQ">DGP Headquarters</option>
            )}
          </select>
        </div>

        <div className="j-form-group">
          <label>जोन (Zone)</label>
          <select value={zone} onChange={handleZoneChange} disabled={!hq}>
            <option value="" disabled>जोन चुनें (Select Zone)</option>
            {zones.map(z => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>

        <div className="j-form-group">
          <label>रेंज (Range)</label>
          <select value={range} onChange={handleRangeChange} disabled={!zone}>
            <option value="" disabled>रेंज चुनें (Select Range)</option>
            {ranges.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {/* Searchable Dropdowns for District & Station */}
        <div className="j-form-group">
          <label>जिला (District) - टाइप करें या चुनें</label>
          <input 
            list="districts-list" 
            value={district} 
            onChange={handleDistrictChange} 
            disabled={!range} 
            placeholder="Type to search district..." 
          />
          <datalist id="districts-list">
            {districts.map(d => <option key={d} value={d} />)}
          </datalist>
        </div>

        <div className="j-form-group">
          <label>पुलिस स्टेशन (Police Station) - टाइप करें या चुनें</label>
          <input 
            list="stations-list" 
            value={station} 
            onChange={handleStationChange} 
            disabled={!district || !districts.includes(district)} 
            placeholder="Type to search station..." 
          />
          <datalist id="stations-list">
            {stations.map(s => <option key={s} value={s} />)}
          </datalist>
        </div>
        
        {/* Contact Card */}
        {contactDetails && (
          <div className="contact-card">
            <h3>{station} थाना (Police Station)</h3>
            <div className="contact-info-row">
              <span className="contact-label">एस.एच.ओ (SHO):</span>
              <span className="contact-value">{contactDetails.shoName}</span>
            </div>
            <div className="contact-info-row">
              <span className="contact-label">सी.यू.जी नंबर (CUG):</span>
              <span className="contact-value">{contactDetails.cugNumber}</span>
            </div>
          </div>
        )}

        <button className="j-submit-btn" onClick={handleSubmit}>
          सिस्टम अपडेट करें (Apply Filter Globally)
        </button>
      </div>
    </div>
  );
};

export default JurisdictionSelector;
