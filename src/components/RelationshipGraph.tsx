import { Network, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

export default function RelationshipGraph() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
          <Network className="w-8 h-8 text-amber-600" />
          Legal Relationship Graph
        </h1>
        <p className="text-slate-600">Interactive visualization of legal entities, precedents, and their interconnections</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-6">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <select className="px-4 py-2 border border-slate-300 rounded-lg text-sm">
              <option>Case: CRM-234-2024</option>
              <option>All Related Cases</option>
              <option>Precedent Network</option>
            </select>
            <select className="px-4 py-2 border border-slate-300 rounded-lg text-sm">
              <option>View: Full Network</option>
              <option>View: Parties Only</option>
              <option>View: Legal Sections</option>
              <option>View: Precedents</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <ZoomIn className="w-5 h-5 text-slate-600" />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <ZoomOut className="w-5 h-5 text-slate-600" />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <Maximize2 className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        <div className="p-8 bg-slate-50">
          <div className="bg-white rounded-lg p-8 min-h-[600px] relative overflow-hidden">
            <svg width="100%" height="600" viewBox="0 0 800 600">
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                </marker>
              </defs>

              <line x1="400" y1="300" x2="250" y2="150" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <line x1="400" y1="300" x2="550" y2="150" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <line x1="400" y1="300" x2="200" y2="350" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <line x1="400" y1="300" x2="600" y2="350" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <line x1="400" y1="300" x2="300" y2="480" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <line x1="400" y1="300" x2="500" y2="480" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrowhead)" />

              <line x1="250" y1="150" x2="200" y2="350" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="5,5" />
              <line x1="550" y1="150" x2="600" y2="350" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="5,5" />

              <circle cx="400" cy="300" r="50" fill="#f59e0b" />
              <text x="400" y="295" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">CRM-234</text>
              <text x="400" y="312" textAnchor="middle" fontSize="11" fill="white">Current Case</text>

              <circle cx="250" cy="150" r="40" fill="#3b82f6" />
              <text x="250" y="148" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">IPC 420</text>
              <text x="250" y="162" textAnchor="middle" fontSize="10" fill="white">Cheating</text>

              <circle cx="550" cy="150" r="40" fill="#3b82f6" />
              <text x="550" y="148" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">IPC 468</text>
              <text x="550" y="162" textAnchor="middle" fontSize="10" fill="white">Forgery</text>

              <rect x="150" y="320" width="100" height="60" rx="8" fill="#10b981" />
              <text x="200" y="345" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white">Prosecution</text>
              <text x="200" y="362" textAnchor="middle" fontSize="9" fill="white">State of MH</text>

              <rect x="550" y="320" width="100" height="60" rx="8" fill="#ef4444" />
              <text x="600" y="345" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white">Defense</text>
              <text x="600" y="362" textAnchor="middle" fontSize="9" fill="white">Accused</text>

              <circle cx="300" cy="480" r="35" fill="#8b5cf6" />
              <text x="300" y="478" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white">SC 2019</text>
              <text x="300" y="492" textAnchor="middle" fontSize="9" fill="white">Precedent</text>

              <circle cx="500" cy="480" r="35" fill="#8b5cf6" />
              <text x="500" y="478" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white">HC 2021</text>
              <text x="500" y="492" textAnchor="middle" fontSize="9" fill="white">Precedent</text>

              <circle cx="100" cy="250" r="25" fill="#ec4899" />
              <text x="100" y="248" textAnchor="middle" fontSize="10" fill="white">W-1</text>
              <text x="100" y="260" textAnchor="middle" fontSize="8" fill="white">Witness</text>

              <circle cx="700" cy="250" r="25" fill="#ec4899" />
              <text x="700" y="248" textAnchor="middle" fontSize="10" fill="white">W-2</text>
              <text x="700" y="260" textAnchor="middle" fontSize="8" fill="white">Witness</text>

              <line x1="100" y1="250" x2="150" y2="320" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="700" y1="250" x2="650" y2="320" stroke="#cbd5e1" strokeWidth="1.5" />
            </svg>

            <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg border border-slate-200 p-4">
              <h4 className="font-semibold text-slate-900 mb-3 text-sm">Legend</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-amber-600 rounded-full"></div>
                  <span className="text-slate-700">Current Case</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                  <span className="text-slate-700">Legal Sections</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                  <span className="text-slate-700">Prosecution</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                  <span className="text-slate-700">Defense</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                  <span className="text-slate-700">Precedents</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-pink-600 rounded-full"></div>
                  <span className="text-slate-700">Witnesses</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Network Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Total Nodes</span>
              <span className="font-bold text-slate-900">28</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Connections</span>
              <span className="font-bold text-slate-900">47</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Precedents Cited</span>
              <span className="font-bold text-slate-900">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Related Cases</span>
              <span className="font-bold text-slate-900">6</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Key Connections</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span className="text-slate-700">IPC 420 → BNS 318</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              <span className="text-slate-700">SC 2019 → Current Case</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <span className="text-slate-700">Witness-1 → Evidence-34</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded">
              <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
              <span className="text-slate-700">Case → 3 Legal Sections</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Analysis</h3>
          <div className="space-y-3">
            <div className="bg-blue-50 border-l-4 border-blue-600 p-3 rounded">
              <p className="text-xs text-blue-900 font-medium">Strong Legal Basis</p>
              <p className="text-xs text-blue-700 mt-1">Well-connected to precedents</p>
            </div>
            <div className="bg-amber-50 border-l-4 border-amber-600 p-3 rounded">
              <p className="text-xs text-amber-900 font-medium">Complex Network</p>
              <p className="text-xs text-amber-700 mt-1">Multiple intersecting factors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
