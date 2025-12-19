
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Review, DashboardStats, Sentiment } from '../types';

interface DashboardProps {
  reviews: Review[];
}

const Dashboard: React.FC<DashboardProps> = ({ reviews }) => {
  const stats: DashboardStats = useMemo(() => {
    if (reviews.length === 0) return { totalReviews: 0, averageRating: 0, goodCount: 0, badCount: 0 };
    
    const good = reviews.filter(r => r.aiSentiment === Sentiment.GOOD).length;
    const totalRating = reviews.reduce((acc, r) => acc + r.aiRating, 0);
    
    return {
      totalReviews: reviews.length,
      averageRating: Number((totalRating / reviews.length).toFixed(1)),
      goodCount: good,
      badCount: reviews.length - good
    };
  }, [reviews]);

  const chartData = useMemo(() => {
    return [
      { name: 'Good', value: stats.goodCount, color: '#22c55e' },
      { name: 'Bad', value: stats.badCount, color: '#ef4444' }
    ];
  }, [stats]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reviews', value: stats.totalReviews, color: 'indigo' },
          { label: 'Avg AI Rating', value: `${stats.averageRating}/5`, color: 'amber' },
          { label: 'Good Reviews', value: stats.goodCount, color: 'green' },
          { label: 'Bad Reviews', value: stats.badCount, color: 'red' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{item.label}</p>
            <p className={`text-2xl font-bold text-${item.color}-600`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Sentiment Distribution</h3>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={60}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
