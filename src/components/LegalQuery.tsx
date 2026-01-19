import { Search, Book, Bookmark, ExternalLink, Languages, Filter } from 'lucide-react';
import { useState } from 'react';

export default function LegalQuery() {
  const [language, setLanguage] = useState('english');
  const [jurisdiction, setJurisdiction] = useState('all');

  const jurisdictions = [
    'All Jurisdictions',
    'Corporate Law',
    'Criminal Law',
    'Information Technology',
    'Environmental Law',
    'Tax Law',
    'Labour Law'
  ];

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Legal Research Query</h1>
          <p className="text-slate-600">Ask questions about Indian Penal Code, BNS, and regulatory statutes</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex gap-4 mb-4">
            <button
              onClick={() => setLanguage('english')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                language === 'english'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Languages className="w-4 h-4" />
              English
            </button>
            <button
              onClick={() => setLanguage('hindi')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                language === 'hindi'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Languages className="w-4 h-4" />
              हिंदी
            </button>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              <Filter className="w-4 h-4 inline mr-2" />
              Jurisdiction Filter
            </label>
            <select
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            >
              {jurisdictions.map((j, i) => (
                <option key={i} value={j.toLowerCase().replace(/\s+/g, '-')}>{j}</option>
              ))}
            </select>
          </div>

          <div className="relative">
            <textarea
              placeholder="Enter your legal query... (e.g., What are the penalties for online fraud under IT Act?)"
              className="w-full h-32 px-4 py-3 pr-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 resize-none"
            />
            <button className="absolute bottom-4 right-4 p-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-6">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
              <Book className="w-5 h-5 text-amber-600" />
              Query Response
            </h2>
          </div>
          <div className="p-6">
            <div className="prose max-w-none">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Relevant Sections</h3>

              <div className="bg-slate-50 border-l-4 border-amber-600 p-4 mb-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-slate-900">IPC Section 420</h4>
                  <span className="text-xs bg-slate-200 px-2 py-1 rounded">IPC</span>
                </div>
                <p className="text-slate-700 mb-3">
                  Cheating and dishonestly inducing delivery of property - Whoever cheats and thereby dishonestly
                  induces the person deceived to deliver any property...
                </p>
                <div className="flex items-center gap-2 text-sm text-amber-700">
                  <ExternalLink className="w-4 h-4" />
                  <a href="#" className="hover:underline">View Full Text - Govt. Gazette Ref: IPC-1860-SEC420</a>
                </div>
              </div>

              <div className="bg-slate-50 border-l-4 border-amber-600 p-4 mb-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-slate-900">BNS Section 318</h4>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">BNS 2023</span>
                </div>
                <p className="text-slate-700 mb-3">
                  Cheating and dishonestly inducing delivery of property (Equivalent to IPC 420) -
                  Updated provisions under the new Bharatiya Nyaya Sanhita...
                </p>
                <div className="flex items-center gap-2 text-sm text-amber-700">
                  <ExternalLink className="w-4 h-4" />
                  <a href="#" className="hover:underline">View Full Text - Govt. Gazette Ref: BNS-2023-SEC318</a>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 mb-3 mt-6">Landmark Judgments</h3>

              <div className="border border-slate-200 rounded-lg p-4 mb-3">
                <div className="flex items-start gap-3">
                  <Bookmark className="w-5 h-5 text-amber-600 mt-1" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 mb-1">
                      State of Maharashtra v. Balakrishna Dattatraya Kumbhar (2013)
                    </h4>
                    <p className="text-sm text-slate-600 mb-2">Supreme Court of India</p>
                    <p className="text-slate-700 mb-2">
                      Key precedent on establishing mens rea in cheating cases under Section 420 IPC...
                    </p>
                    <a href="#" className="text-sm text-amber-700 hover:underline flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      View Full Judgment
                    </a>
                  </div>
                </div>
              </div>

              <div className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Bookmark className="w-5 h-5 text-amber-600 mt-1" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 mb-1">
                      R. Kalyani v. Janak C. Mehta (2009)
                    </h4>
                    <p className="text-sm text-slate-600 mb-2">Supreme Court of India</p>
                    <p className="text-slate-700 mb-2">
                      Clarification on dishonest intention at the time of making promise in fraud cases...
                    </p>
                    <a href="#" className="text-sm text-amber-700 hover:underline flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      View Full Judgment
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-amber-900">
            <strong>Note:</strong> All responses are generated using Retrieval-Augmented Generation (RAG)
            with verified citations from official government sources. Always consult with a legal professional
            for case-specific advice.
          </p>
        </div>
      </div>
    </div>
  );
}
