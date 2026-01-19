import { FileText, Upload, Download, Eye, CheckCircle, XCircle } from 'lucide-react';

export default function DocumentAnalyzer() {
  const analyzedDocs = [
    {
      name: 'Case_Order_234_2024.pdf',
      size: '2.4 MB',
      status: 'completed',
      date: '2024-01-18',
      type: 'Court Order',
    },
    {
      name: 'Witness_Statement_A1.pdf',
      size: '1.1 MB',
      status: 'completed',
      date: '2024-01-17',
      type: 'Witness Statement',
    },
    {
      name: 'Evidence_Document_45.pdf',
      size: '3.8 MB',
      status: 'processing',
      date: '2024-01-19',
      type: 'Evidence',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
          <FileText className="w-8 h-8 text-amber-600" />
          Legal Document Analyzer
        </h1>
        <p className="text-slate-600">Upload and analyze legal documents with AI-powered summarization</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2">
          <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-slate-300 p-12 text-center hover:border-amber-500 transition-colors cursor-pointer mb-6">
            <Upload className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Upload Document</h3>
            <p className="text-slate-600 mb-4">Drag and drop or click to select files</p>
            <p className="text-sm text-slate-500">Supported: PDF, DOC, DOCX (Max 50MB)</p>
            <button className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium">
              Browse Files
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-900">Analysis Result</h2>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-slate-900">Case_Order_234_2024.pdf</h3>
                  <button className="flex items-center gap-2 text-amber-700 hover:text-amber-800">
                    <Download className="w-4 h-4" />
                    <span className="text-sm">Download Summary</span>
                  </button>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-slate-600 mb-2"><strong>Document Type:</strong> Court Order</p>
                  <p className="text-sm text-slate-600 mb-2"><strong>Issued By:</strong> Sessions Court, Mumbai</p>
                  <p className="text-sm text-slate-600 mb-2"><strong>Date:</strong> 15 January 2024</p>
                  <p className="text-sm text-slate-600"><strong>Pages:</strong> 24</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-3">Executive Summary</h4>
                <div className="prose prose-sm max-w-none">
                  <p className="text-slate-700 leading-relaxed">
                    The court order addresses the criminal case CRM-234-2024 involving charges under IPC Sections
                    420 (Cheating), 468 (Forgery), and 471 (Using forged documents). The order was issued by
                    Hon. Justice R.K. Sharma on January 15, 2024, following the preliminary hearing.
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-3">Key Points Extracted</h4>
                <div className="space-y-3">
                  <div className="flex gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-900">Bail Application Denied</p>
                      <p className="text-xs text-green-700">
                        Court denied bail citing severity of charges and flight risk concerns
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Next Hearing Scheduled</p>
                      <p className="text-xs text-blue-700">
                        Matter adjourned to February 8, 2024 for witness examination
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-3 bg-amber-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-900">Evidence Submission Deadline</p>
                      <p className="text-xs text-amber-700">
                        Prosecution directed to submit remaining evidence by January 25, 2024
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-3">Legal Sections Cited</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                    IPC Section 420
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                    IPC Section 468
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                    IPC Section 471
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                    CrPC Section 439
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Final Verdict Summary</h4>
                <div className="bg-slate-900 text-white rounded-lg p-4">
                  <p className="text-sm leading-relaxed">
                    "After considering the submissions made by both parties and examining the material on record,
                    this Court is of the opinion that the accused has committed a prima facie case of cheating and
                    forgery. The bail application is hereby rejected. The matter is adjourned to February 8, 2024
                    for further proceedings."
                  </p>
                  <p className="text-xs text-slate-400 mt-3">- Hon. Justice R.K. Sharma</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Upload Statistics</h3>
            <div className="space-y-4">
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <p className="text-3xl font-bold text-slate-900">127</p>
                <p className="text-sm text-slate-600">Documents Processed</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <p className="text-3xl font-bold text-slate-900">2,845</p>
                <p className="text-sm text-slate-600">Pages Analyzed</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <p className="text-3xl font-bold text-slate-900">98.5%</p>
                <p className="text-sm text-slate-600">Accuracy Rate</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Recent Documents</h3>
            <div className="space-y-3">
              {analyzedDocs.map((doc, index) => (
                <div key={index} className="border border-slate-200 rounded-lg p-3 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{doc.name}</p>
                      <p className="text-xs text-slate-600">{doc.size} • {doc.date}</p>
                      <span className="inline-block mt-1 text-xs px-2 py-0.5 bg-slate-100 text-slate-700 rounded">
                        {doc.type}
                      </span>
                    </div>
                    {doc.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
                    )}
                  </div>
                  {doc.status === 'completed' && (
                    <button className="mt-2 w-full flex items-center justify-center gap-2 px-3 py-1.5 bg-amber-600 text-white rounded text-xs font-medium hover:bg-amber-700 transition-colors">
                      <Eye className="w-3 h-3" />
                      View Summary
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h4 className="font-semibold text-amber-900 text-sm mb-2">Processing Features</h4>
            <ul className="space-y-1 text-xs text-amber-800">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3" />
                Extract key arguments
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3" />
                Identify legal sections
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3" />
                Summarize verdicts
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3" />
                Generate citations
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
