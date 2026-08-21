import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import { useState } from 'react';
import { BarChart3, Hexagon } from 'lucide-react';
import type { ScoreMetric } from '../types';
import { getScoreColor } from '../utils/scoreHelpers';

interface ScoreBreakdownProps {
  metrics: ScoreMetric[];
}

export default function ScoreBreakdown({ metrics }: ScoreBreakdownProps) {
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');

  const radarData = metrics.map((m) => ({
    subject: m.label,
    score: m.score,
    fullMark: m.maxScore,
  }));

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-semibold text-slate-800">Score Breakdown</h3>
        <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
          <button
            onClick={() => setChartType('bar')}
            className={`p-1.5 rounded-md transition-all ${
              chartType === 'bar' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
            aria-label="Bar chart view"
          >
            <BarChart3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setChartType('radar')}
            className={`p-1.5 rounded-md transition-all ${
              chartType === 'radar' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
            aria-label="Radar chart view"
          >
            <Hexagon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="h-64 sm:h-72">
        {chartType === 'bar' ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="label"
                tick={{ fontSize: 12, fill: '#475569', fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
                width={120}
              />
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '13px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
                cursor={{ fill: '#f8fafc' }}
                formatter={(value: number) => [`${value}/100`, 'Score']}
              />
              <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={28}>
                {metrics.map((entry, index) => (
                  <Cell key={index} fill={getScoreColor(entry.score)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#475569' }} />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '13px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
                formatter={(value: number) => [`${value}/100`, 'Score']}
              />
              <Radar
                dataKey="score"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Metric descriptions */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/80">
            <div
              className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
              style={{ backgroundColor: getScoreColor(metric.score) }}
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-700">{metric.label}</span>
                <span
                  className="text-xs font-bold"
                  style={{ color: getScoreColor(metric.score) }}
                >
                  {metric.score}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{metric.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
