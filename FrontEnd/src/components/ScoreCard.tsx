import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Minus, Award, Shield, ThumbsUp, AlertTriangle, XCircle } from 'lucide-react';
import { getScoreColor, getScoreTrailColor } from '../utils/scoreHelpers';

interface ScoreCardProps {
  score: number;
  label: string;
  description: string;
}

function getScoreIcon(score: number) {
  if (score >= 90) return <Award className="w-5 h-5" />;
  if (score >= 80) return <ThumbsUp className="w-5 h-5" />;
  if (score >= 70) return <Shield className="w-5 h-5" />;
  if (score >= 60) return <AlertTriangle className="w-5 h-5" />;
  return <XCircle className="w-5 h-5" />;
}

function getTrendIcon(score: number) {
  if (score >= 80) return <TrendingUp className="w-4 h-4 text-emerald-500" />;
  if (score >= 60) return <Minus className="w-4 h-4 text-amber-500" />;
  return <TrendingDown className="w-4 h-4 text-red-500" />;
}

export default function ScoreCard({ score, label, description }: ScoreCardProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const color = getScoreColor(score);
  const trailColor = getScoreTrailColor(score);

  // Animate score counting up
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(interval);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [score]);

  // SVG circle parameters
  const size = 180;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm card-hover animate-slide-up">
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
        {/* Radial Score */}
        <div className="relative flex-shrink-0">
          <svg width={size} height={size} className="-rotate-90">
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={trailColor}
              strokeWidth={strokeWidth}
            />
            {/* Score circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-slate-800">{animatedScore}</span>
            <span className="text-sm text-slate-400 font-medium">/100</span>
          </div>
        </div>

        {/* Score details */}
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: trailColor, color }}
            >
              {getScoreIcon(score)}
            </div>
            <h2 className="text-xl font-bold text-slate-800">{label}</h2>
            {getTrendIcon(score)}
          </div>
          <p className="text-sm text-slate-500 leading-relaxed max-w-md">{description}</p>
        </div>
      </div>
    </div>
  );
}
