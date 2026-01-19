import { GitCompare, ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';

export default function ClauseComparison() {
  const [searchTerm, setSearchTerm] = useState('');

  const comparisons = [
    {
      ipcSection: '420',
      ipcTitle: 'Cheating and dishonestly inducing delivery of property',
      ipcText: 'Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, or anything which is signed or sealed, and which is capable of being converted into a valuable security, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.',
      bnsSection: '318',
      bnsTitle: 'Cheating and dishonestly inducing delivery of property',
      bnsText: 'Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, or anything which is signed or sealed, and which is capable of being converted into a valuable security, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.',
      changes: 'Section number updated. Minor linguistic refinements for clarity.',
    },
    {
      ipcSection: '375',
      ipcTitle: 'Rape',
      ipcText: 'A man is said to commit "rape" if he has sexual intercourse with a woman under circumstances falling under any of the seven descriptions...',
      bnsSection: '63',
      bnsTitle: 'Rape',
      bnsText: 'Whoever, commits rape shall be punished with rigorous imprisonment of either description for a term which shall not be less than ten years, but which may extend to imprisonment for life...',
      changes: 'Significant restructuring. Enhanced minimum punishment. Added clarity on consent definitions.',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
          <GitCompare className="w-8 h-8 text-amber-600" />
          IPC vs BNS Comparison
        </h1>
        <p className="text-slate-600">Side-by-side analysis of legislative changes between IPC and Bharatiya Nyaya Sanhita</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by IPC section number or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          />
        </div>
      </div>

      <div className="space-y-6">
        {comparisons.map((comp, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-slate-50 to-amber-50 p-4 border-b border-slate-200">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-slate-700 text-white text-sm font-semibold rounded">
                    IPC {comp.ipcSection}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-amber-600" />
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-700 text-white text-sm font-semibold rounded">
                    BNS {comp.bnsSection}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 divide-x divide-slate-200">
              <div className="p-6">
                <div className="mb-4">
                  <span className="inline-block px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded mb-2">
                    INDIAN PENAL CODE (1860)
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900">{comp.ipcTitle}</h3>
                </div>
                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-slate-700 text-sm leading-relaxed">{comp.ipcText}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded mb-2">
                    BHARATIYA NYAYA SANHITA (2023)
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900">{comp.bnsTitle}</h3>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-slate-700 text-sm leading-relaxed">{comp.bnsText}</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border-t border-amber-200 p-4">
              <p className="text-sm text-amber-900">
                <strong className="font-semibold">Key Changes:</strong> {comp.changes}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-slate-100 rounded-lg p-6">
        <h3 className="font-semibold text-slate-900 mb-3">Quick Statistics</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">511</p>
            <p className="text-sm text-slate-600">Total IPC Sections</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-blue-700">356</p>
            <p className="text-sm text-slate-600">Total BNS Sections</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">175</p>
            <p className="text-sm text-slate-600">Modified Sections</p>
          </div>
        </div>
      </div>
    </div>
  );
}
