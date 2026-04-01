import { useState } from 'react';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';
import Preview from './components/Preview';
import SuccessModal from './components/SuccessModal';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [showSuccess, setShowSuccess] = useState(false);

  return (
    <div className="min-h-screen bg-background text-on-surface font-body selection:bg-primary/30">
      {currentView === 'dashboard' && <Dashboard onNavigate={setCurrentView} />}
      {currentView === 'editor' && <Editor onNavigate={setCurrentView} onPublish={() => setShowSuccess(true)} />}
      {currentView === 'preview' && <Preview onNavigate={setCurrentView} />}
      
      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} onNavigate={setCurrentView} />}
    </div>
  );
}
