import { Dna, Calendar, User, FileText, TrendingUp, AlertCircle } from 'lucide-react';

export default function CaseDNA() {
  const caseMetrics = [
    { label: 'Complexity Score', value: '7.8/10', icon: TrendingUp, color: 'amber' },
    { label: 'Legal Precedents', value: '24', icon: FileText, color: 'blue' },
    { label: 'Key Witnesses', value: '8', icon: User, color: 'green' },
    { label: 'Evidence Items', value: '156', icon: FileText, color: 'slate' },
  ];

  const timeline = [
    { date: '15 Jan 2024', event: 'FIR Filed', status: 'completed' },
    { date: '18 Jan 2024', event: 'First Hearing', status: 'completed' },
    { date: '25 Jan 2024', event: 'Evidence Submission', status: 'completed' },
    { date: '08 Feb 2024', event: 'Witness Examination', status: 'in-progress' },
    { date: '22 Feb 2024', event: 'Final Arguments', status: 'pending' },
    { date: 'TBD', event: 'Verdict', status: 'pending' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
          <Dna className="w-8 h-8 text-amber-600" />
          Case DNA Engine
        </h1>
        <p className="text-slate-600">Deep structural analysis of case components and relationships</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Case ID: CRM-234-2024</h2>
            <p className="text-slate-600">State of Maharashtra vs. Accused Name</p>
          </div>
          <div className="px-4 py-2 bg-amber-100 text-amber-800 rounded-lg font-semibold">
            Active
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          {caseMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="bg-slate-50 rounded-lg p-4">
                <div className={`w-10 h-10 bg-${metric.color}-100 rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 text-${metric.color}-600`} />
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-1">{metric.value}</p>
                <p className="text-sm text-slate-600">{metric.label}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-blue-50 rounded-lg p-6">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Dna className="w-5 h-5 text-amber-600" />
            Case DNA Helix Visualization
          </h3>
          <div className="bg-white rounded-lg p-8">
            <div className="flex items-center justify-center">
              <svg width="600" height="200" viewBox="0 0 600 200">
                <path
                  d="M 50 100 Q 100 50, 150 100 T 250 100 T 350 100 T 450 100 T 550 100"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  fill="none"
                />
                <path
                  d="M 50 100 Q 100 150, 150 100 T 250 100 T 350 100 T 450 100 T 550 100"
                  stroke="#3b82f6"
                  strokeWidth="3"
                  fill="none"
                />

                <line x1="50" y1="100" x2="50" y2="100" stroke="#64748b" strokeWidth="2" />
                <line x1="150" y1="100" x2="150" y2="100" stroke="#64748b" strokeWidth="2" />
                <line x1="250" y1="100" x2="250" y2="100" stroke="#64748b" strokeWidth="2" />
                <line x1="350" y1="100" x2="350" y2="100" stroke="#64748b" strokeWidth="2" />
                <line x1="450" y1="100" x2="450" y2="100" stroke="#64748b" strokeWidth="2" />

                <circle cx="50" cy="100" r="6" fill="#f59e0b" />
                <circle cx="150" cy="100" r="6" fill="#3b82f6" />
                <circle cx="250" cy="100" r="6" fill="#f59e0b" />
                <circle cx="350" cy="100" r="6" fill="#3b82f6" />
                <circle cx="450" cy="100" r="6" fill="#f59e0b" />
                <circle cx="550" cy="100" r="6" fill="#3b82f6" />

                <text x="50" y="140" textAnchor="middle" fontSize="12" fill="#64748b">Facts</text>
                <text x="150" y="140" textAnchor="middle" fontSize="12" fill="#64748b">Evidence</text>
                <text x="250" y="140" textAnchor="middle" fontSize="12" fill="#64748b">Law</text>
                <text x="350" y="140" textAnchor="middle" fontSize="12" fill="#64748b">Precedent</text>
                <text x="450" y="140" textAnchor="middle" fontSize="12" fill="#64748b">Arguments</text>
                <text x="550" y="140" textAnchor="middle" fontSize="12" fill="#64748b">Verdict</text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-600" />
              Case Timeline
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full ${
                      item.status === 'completed' ? 'bg-green-500' :
                      item.status === 'in-progress' ? 'bg-amber-500' :
                      'bg-slate-300'
                    }`}></div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-12 bg-slate-200 my-1"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="font-medium text-slate-900">{item.event}</p>
                    <p className="text-sm text-slate-600">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              Critical Case Elements
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="border-l-4 border-red-500 bg-red-50 p-4 rounded">
                <h4 className="font-semibold text-red-900 mb-1">High Risk Factor</h4>
                <p className="text-sm text-red-700">Witness credibility challenged by defense - requires corroboration</p>
              </div>

              <div className="border-l-4 border-amber-500 bg-amber-50 p-4 rounded">
                <h4 className="font-semibold text-amber-900 mb-1">Key Evidence Gap</h4>
                <p className="text-sm text-amber-700">Digital forensics report pending - critical for establishing timeline</p>
              </div>

              <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded">
                <h4 className="font-semibold text-green-900 mb-1">Strong Point</h4>
                <p className="text-sm text-green-700">Documentary evidence aligns with 3 independent witness statements</p>
              </div>

              <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded">
                <h4 className="font-semibold text-blue-900 mb-1">Legal Precedent</h4>
                <p className="text-sm text-blue-700">Similar case (SC 2019) established favorable interpretation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Case Strength Analysis</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Prosecution Case Strength</span>
              <span className="text-sm font-bold text-green-600">72%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full" style={{ width: '72%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Defense Arguments Impact</span>
              <span className="text-sm font-bold text-amber-600">45%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div className="bg-amber-500 h-3 rounded-full" style={{ width: '45%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Evidence Quality Score</span>
              <span className="text-sm font-bold text-blue-600">85%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div className="bg-blue-500 h-3 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
