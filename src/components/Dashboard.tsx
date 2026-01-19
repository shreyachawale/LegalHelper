import { TrendingUp, FileText, Scale, Clock } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Queries Resolved', value: '12,847', icon: FileText, trend: '+12%' },
    { label: 'Cases Analyzed', value: '3,421', icon: Scale, trend: '+8%' },
    { label: 'Documents Processed', value: '8,934', icon: FileText, trend: '+15%' },
    { label: 'Avg Response Time', value: '2.3s', icon: Clock, trend: '-5%' },
  ];

  const recentQueries = [
    { query: 'Section 420 IPC vs BNS equivalent', time: '2 mins ago', status: 'completed' },
    { query: 'Landmark judgments on cyber fraud', time: '15 mins ago', status: 'completed' },
    { query: 'Environmental law violations penalties', time: '1 hour ago', status: 'completed' },
    { query: 'Corporate governance compliance', time: '2 hours ago', status: 'completed' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Legal Research Dashboard</h1>
        <p className="text-slate-600">Overview of your legal research activity and system performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-amber-50 rounded-lg">
                  <Icon className="w-6 h-6 text-amber-600" />
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-green-600 font-medium">{stat.trend}</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</h3>
              <p className="text-sm text-slate-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentQueries.map((query, index) => (
                <div key={index} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-slate-900 font-medium mb-1">{query.query}</p>
                    <p className="text-sm text-slate-500">{query.time}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full">
                    {query.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 border-2 border-slate-200 rounded-lg hover:border-amber-500 hover:bg-amber-50 transition-all group">
                <FileText className="w-6 h-6 text-slate-600 group-hover:text-amber-600 mb-2" />
                <p className="text-sm font-medium text-slate-900">New Query</p>
              </button>
              <button className="p-4 border-2 border-slate-200 rounded-lg hover:border-amber-500 hover:bg-amber-50 transition-all group">
                <Scale className="w-6 h-6 text-slate-600 group-hover:text-amber-600 mb-2" />
                <p className="text-sm font-medium text-slate-900">Compare Laws</p>
              </button>
              <button className="p-4 border-2 border-slate-200 rounded-lg hover:border-amber-500 hover:bg-amber-50 transition-all group">
                <FileText className="w-6 h-6 text-slate-600 group-hover:text-amber-600 mb-2" />
                <p className="text-sm font-medium text-slate-900">Upload Doc</p>
              </button>
              <button className="p-4 border-2 border-slate-200 rounded-lg hover:border-amber-500 hover:bg-amber-50 transition-all group">
                <TrendingUp className="w-6 h-6 text-slate-600 group-hover:text-amber-600 mb-2" />
                <p className="text-sm font-medium text-slate-900">View Reports</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
