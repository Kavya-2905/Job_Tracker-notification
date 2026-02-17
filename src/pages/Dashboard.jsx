
import React from 'react';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-2">Welcome back, Alex! 👋</h3>
        <p className="text-slate-500">You have 2 pending assignments and 1 mock interview scheduled for today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-40 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400">
            Widget {i} Placeholder
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
