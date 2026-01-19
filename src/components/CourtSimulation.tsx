import { Gavel, Users, Play, Pause, RotateCcw, Volume2 } from 'lucide-react';
import { useState } from 'react';

export default function CourtSimulation() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentPhase, setCurrentPhase] = useState('opening');

  const phases = [
    { id: 'opening', label: 'Opening Statements', duration: '15 min' },
    { id: 'prosecution', label: 'Prosecution Evidence', duration: '45 min' },
    { id: 'cross', label: 'Cross Examination', duration: '30 min' },
    { id: 'defense', label: 'Defense Arguments', duration: '40 min' },
    { id: 'closing', label: 'Closing Statements', duration: '20 min' },
    { id: 'verdict', label: 'Verdict', duration: '10 min' },
  ];

  const participants = [
    { role: 'Judge', name: 'Hon. Justice Sharma', status: 'presiding' },
    { role: 'Prosecutor', name: 'Adv. Rajesh Kumar', status: 'active' },
    { role: 'Defense', name: 'Adv. Priya Singh', status: 'active' },
    { role: 'Witness', name: 'Mr. Amit Verma', status: 'waiting' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
          <Gavel className="w-8 h-8 text-amber-600" />
          Court Simulation Room
        </h1>
        <p className="text-slate-600">Interactive courtroom environment for legal procedure training</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2">
          <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg mb-4">
            <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative">
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/50 to-transparent p-4">
                <div className="flex items-center gap-2 text-white">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">LIVE SIMULATION</span>
                </div>
              </div>

              <div className="text-center">
                <div className="w-32 h-32 bg-amber-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Gavel className="w-16 h-16 text-amber-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Criminal Case No. 234/2024</h3>
                <p className="text-slate-300">State of Maharashtra vs. Accused</p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm font-medium">Current Phase: Opening Statements</span>
                    <span className="text-amber-400 text-sm">00:05:23 / 15:00</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-amber-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 p-4 flex items-center justify-center gap-4">
              <button
                onClick={() => setIsSimulating(!isSimulating)}
                className="p-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                {isSimulating ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              <button className="p-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
                <RotateCcw className="w-6 h-6" />
              </button>
              <button className="p-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
                <Volume2 className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Simulation Timeline</h3>
            <div className="space-y-2">
              {phases.map((phase, index) => (
                <div
                  key={phase.id}
                  className={`flex items-center gap-4 p-3 rounded-lg transition-all ${
                    currentPhase === phase.id
                      ? 'bg-amber-50 border-l-4 border-amber-600'
                      : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    currentPhase === phase.id
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-300 text-slate-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{phase.label}</p>
                  </div>
                  <span className="text-sm text-slate-600">{phase.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-600" />
              Participants
            </h3>
            <div className="space-y-3">
              {participants.map((participant, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                    {participant.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">{participant.name}</p>
                    <p className="text-xs text-slate-600">{participant.role}</p>
                  </div>
                  <span className={`w-2 h-2 rounded-full ${
                    participant.status === 'active' ? 'bg-green-500' :
                    participant.status === 'presiding' ? 'bg-amber-500' :
                    'bg-slate-400'
                  }`}></span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Case Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-600">Case Type</p>
                <p className="font-medium text-slate-900">Criminal</p>
              </div>
              <div>
                <p className="text-slate-600">Charges</p>
                <p className="font-medium text-slate-900">IPC 420, 468, 471</p>
              </div>
              <div>
                <p className="text-slate-600">Court</p>
                <p className="font-medium text-slate-900">Sessions Court, Mumbai</p>
              </div>
              <div>
                <p className="text-slate-600">Date Filed</p>
                <p className="font-medium text-slate-900">15 Jan 2024</p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h4 className="font-semibold text-amber-900 text-sm mb-2">AI Assistance</h4>
            <p className="text-xs text-amber-800">
              Real-time suggestions and procedural guidance available during simulation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
