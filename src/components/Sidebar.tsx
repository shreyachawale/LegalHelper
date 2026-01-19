import { Scale, Search, GitCompare, Gavel, Dna, Network, MessageSquare, FileText, LayoutDashboard } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'query', label: 'Legal Query', icon: Search },
    { id: 'comparison', label: 'IPC vs BNS', icon: GitCompare },
    { id: 'simulation', label: 'Court Simulation', icon: Gavel },
    { id: 'casedna', label: 'Case DNA', icon: Dna },
    { id: 'graph', label: 'Legal Graph', icon: Network },
    { id: 'interrogation', label: 'Interrogation', icon: MessageSquare },
    { id: 'documents', label: 'Documents', icon: FileText },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <Scale className="w-8 h-8 text-amber-500" />
          <div>
            <h1 className="text-xl font-semibold">LegalTech AI</h1>
            <p className="text-xs text-slate-400">Powered by RAG</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeView === item.id
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-xs text-slate-400 mb-2">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-slate-300">All Systems Operational</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
