import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Onboarding from './views/Onboarding';
import Home from './views/Home';
import Letters from './views/Letters';
import LetterEditor from './views/LetterEditor';
import Settings from './views/Settings';
import SafetyNet from './views/SafetyNet';
import Appearance from './views/Appearance';
import { MissedCheckIn, FinalReminder, Support, Notified } from './views/Alerts';

const App: React.FC = () => {
  return (
    <AppProvider>
        <HashRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/onboarding" replace />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/home" element={<Home />} />
                <Route path="/letters" element={<Letters />} />
                <Route path="/letters/:id" element={<LetterEditor />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/settings/safety-net" element={<SafetyNet />} />
                <Route path="/settings/appearance" element={<Appearance />} />
                
                {/* Alert Flows */}
                <Route path="/alert/missed" element={<MissedCheckIn />} />
                <Route path="/alert/final" element={<FinalReminder />} />
                <Route path="/alert/support" element={<Support />} />
                <Route path="/alert/notified" element={<Notified />} />
            </Routes>
        </HashRouter>
    </AppProvider>
  );
};

export default App;