import { MessageSquare, Send, Mic, Video, User, Clock } from 'lucide-react';
import { useState } from 'react';

export default function InterrogationRoom() {
  const [message, setMessage] = useState('');

  const conversation = [
    {
      speaker: 'Prosecutor',
      role: 'prosecution',
      text: 'Can you describe your whereabouts on the evening of January 15th, 2024?',
      time: '14:32',
    },
    {
      speaker: 'Witness',
      role: 'witness',
      text: 'I was at the office until approximately 7 PM, then I went directly home.',
      time: '14:33',
    },
    {
      speaker: 'Prosecutor',
      role: 'prosecution',
      text: 'Do you have any evidence to corroborate this claim? Security footage, perhaps?',
      time: '14:34',
    },
    {
      speaker: 'Witness',
      role: 'witness',
      text: 'Yes, the office has CCTV cameras. The footage should show my exit time.',
      time: '14:35',
    },
    {
      speaker: 'Defense',
      role: 'defense',
      text: 'Objection, Your Honor. The witness has already provided a clear timeline.',
      time: '14:35',
    },
    {
      speaker: 'AI Assistant',
      role: 'assistant',
      text: 'Suggestion: Request specific details about the route taken from office to home.',
      time: '14:36',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
          <MessageSquare className="w-8 h-8 text-amber-600" />
          Courtroom Interrogation Room
        </h1>
        <p className="text-slate-600">AI-assisted cross-examination and witness interrogation training</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-xl overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative">
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-white text-sm font-medium">RECORDING</span>
              </div>

              <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
                <Clock className="w-4 h-4 text-white" />
                <span className="text-white text-sm">00:45:23</span>
              </div>

              <div className="grid grid-cols-2 gap-4 p-8 w-full">
                <div className="bg-slate-800/50 rounded-lg p-6 flex flex-col items-center justify-center border-2 border-amber-600">
                  <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mb-3">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-white font-semibold">Prosecutor</h3>
                  <p className="text-slate-400 text-sm">Adv. Rajesh Kumar</p>
                  <div className="mt-3 flex gap-2">
                    <div className="w-1 h-8 bg-green-500 rounded animate-pulse"></div>
                    <div className="w-1 h-8 bg-green-500 rounded animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-1 h-8 bg-green-500 rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1 h-8 bg-green-500 rounded animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                  </div>
                </div>

                <div className="bg-slate-800/50 rounded-lg p-6 flex flex-col items-center justify-center border-2 border-slate-600">
                  <div className="w-20 h-20 bg-slate-600 rounded-full flex items-center justify-center mb-3">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-white font-semibold">Witness</h3>
                  <p className="text-slate-400 text-sm">Mr. Amit Verma</p>
                  <div className="mt-3 flex gap-2">
                    <div className="w-1 h-4 bg-slate-500 rounded"></div>
                    <div className="w-1 h-4 bg-slate-500 rounded"></div>
                    <div className="w-1 h-4 bg-slate-500 rounded"></div>
                    <div className="w-1 h-4 bg-slate-500 rounded"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 p-4 flex items-center justify-center gap-4">
              <button className="p-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
                <Mic className="w-5 h-5" />
              </button>
              <button className="p-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
                <Video className="w-5 h-5" />
              </button>
              <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
                End Session
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-4 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">Conversation Transcript</h3>
            </div>
            <div className="p-6 max-h-96 overflow-y-auto space-y-4">
              {conversation.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    msg.role === 'assistant' ? 'bg-amber-50 -mx-6 px-6 py-3' : ''
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'prosecution' ? 'bg-blue-600' :
                    msg.role === 'defense' ? 'bg-green-600' :
                    msg.role === 'witness' ? 'bg-slate-600' :
                    'bg-amber-600'
                  }`}>
                    <span className="text-white text-xs font-bold">
                      {msg.speaker.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-slate-900 text-sm">{msg.speaker}</span>
                      <span className="text-xs text-slate-500">{msg.time}</span>
                    </div>
                    <p className="text-slate-700 text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">AI Assistance</h3>
            <div className="space-y-3">
              <div className="bg-amber-50 border-l-4 border-amber-600 p-3 rounded">
                <p className="text-xs font-semibold text-amber-900 mb-1">Suggested Question</p>
                <p className="text-xs text-amber-800">
                  "Can you provide the exact address and any landmarks near your office?"
                </p>
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-600 p-3 rounded">
                <p className="text-xs font-semibold text-blue-900 mb-1">Cross-Reference</p>
                <p className="text-xs text-blue-800">
                  Witness statement contradicts CCTV timestamp (Evidence #45)
                </p>
              </div>
              <div className="bg-green-50 border-l-4 border-green-600 p-3 rounded">
                <p className="text-xs font-semibold text-green-900 mb-1">Strong Point</p>
                <p className="text-xs text-green-800">
                  Consistent timeline across three corroborating sources
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Session Info</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-600">Case ID</p>
                <p className="font-medium text-slate-900">CRM-234-2024</p>
              </div>
              <div>
                <p className="text-slate-600">Session Type</p>
                <p className="font-medium text-slate-900">Cross-Examination</p>
              </div>
              <div>
                <p className="text-slate-600">Duration</p>
                <p className="font-medium text-slate-900">45:23 / 60:00</p>
              </div>
              <div>
                <p className="text-slate-600">Questions Asked</p>
                <p className="font-medium text-slate-900">23</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">
                Flag Statement
              </button>
              <button className="w-full px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">
                Add Note
              </button>
              <button className="w-full px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">
                Request Evidence
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Ask AI</h3>
            <div className="space-y-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask for suggestions or legal guidance..."
                className="w-full h-24 px-3 py-2 border border-slate-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
              <button className="w-full px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Send Query
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
