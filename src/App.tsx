import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LegalQuery from './components/LegalQuery';
import ClauseComparison from './components/ClauseComparison';
import CourtSimulation from './components/CourtSimulation';
import CaseDNA from './components/CaseDNA';
import RelationshipGraph from './components/RelationshipGraph';
import InterrogationRoom from './components/InterrogationRoom';
import DocumentAnalyzer from './components/DocumentAnalyzer';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'query':
        return <LegalQuery />;
      case 'comparison':
        return <ClauseComparison />;
      case 'simulation':
        return <CourtSimulation />;
      case 'casedna':
        return <CaseDNA />;
      case 'graph':
        return <RelationshipGraph />;
      case 'interrogation':
        return <InterrogationRoom />;
      case 'documents':
        return <DocumentAnalyzer />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-auto">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
