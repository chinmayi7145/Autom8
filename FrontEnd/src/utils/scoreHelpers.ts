// ============================================================
// ResumeIQ — Score Utility Helpers
// ============================================================

export interface ScoreThreshold {
  label: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  icon: 'excellent' | 'strong' | 'good' | 'average' | 'low';
}

export function getScoreThreshold(score: number): ScoreThreshold {
  if (score >= 90) {
    return {
      label: 'Excellent',
      colorClass: 'text-emerald-600',
      bgClass: 'bg-emerald-50',
      borderClass: 'border-emerald-200',
      icon: 'excellent',
    };
  }
  if (score >= 80) {
    return {
      label: 'Strong',
      colorClass: 'text-blue-600',
      bgClass: 'bg-blue-50',
      borderClass: 'border-blue-200',
      icon: 'strong',
    };
  }
  if (score >= 70) {
    return {
      label: 'Good',
      colorClass: 'text-amber-600',
      bgClass: 'bg-amber-50',
      borderClass: 'border-amber-200',
      icon: 'good',
    };
  }
  if (score >= 60) {
    return {
      label: 'Average',
      colorClass: 'text-orange-600',
      bgClass: 'bg-orange-50',
      borderClass: 'border-orange-200',
      icon: 'average',
    };
  }
  return {
    label: 'Needs Work',
    colorClass: 'text-red-600',
    bgClass: 'bg-red-50',
    borderClass: 'border-red-200',
    icon: 'low',
  };
}

export function getScoreColor(score: number): string {
  if (score >= 90) return '#10b981';
  if (score >= 80) return '#3b82f6';
  if (score >= 70) return '#f59e0b';
  if (score >= 60) return '#f97316';
  return '#ef4444';
}

export function getScoreTrailColor(score: number): string {
  if (score >= 90) return '#d1fae5';
  if (score >= 80) return '#dbeafe';
  if (score >= 70) return '#fef3c7';
  if (score >= 60) return '#ffedd5';
  return '#fee2e2';
}
