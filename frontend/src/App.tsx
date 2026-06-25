import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AssignDuty from './components/AssignDuty';
import Dashboard from './components/Dashboard';
import Officials from './components/Officials';
import LiveMap from './components/LiveMap';
import Calendar from './components/Calendar';
import Reports from './components/Reports';
import AIInsights from './components/AIInsights';
import SOS from './components/SOS';
import Settings from './components/Settings';
import PitchDeck from './components/PitchDeck';
import { HierarchyProvider } from './context/HierarchyContext';

function App() {
  return (
    <HierarchyProvider>
      <Router>
      <div className="flex flex-col h-screen overflow-hidden bg-[#f4f6f8] font-sans">
        <Navbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 flex flex-col h-full bg-[#f4f6f8] pl-2 pt-2 pb-2 pr-2 overflow-hidden">
            <div className="flex-1 bg-[#f4f6f8] rounded-xl overflow-hidden flex flex-col relative z-0">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/officials" element={<Officials />} />
                <Route path="/assign" element={<AssignDuty />} />
                <Route path="/map" element={<LiveMap />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/ai" element={<AIInsights />} />
                <Route path="/sos" element={<SOS />} />
                <Route path="/pitch-deck" element={<PitchDeck />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
    </HierarchyProvider>
  );
}

export default App;
