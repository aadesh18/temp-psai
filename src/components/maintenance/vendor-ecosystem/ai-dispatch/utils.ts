
export const getInSITE22ScoreColor = (score: number) => {
  if (score >= 90) return 'text-green-400';
  if (score >= 85) return 'text-blue-400';
  if (score >= 75) return 'text-yellow-400';
  return 'text-red-400';
};

export const getInSITE22ScoreBadge = (score: number) => {
  if (score >= 90) return 'bg-gradient-to-r from-green-500 to-emerald-600 text-white';
  if (score >= 85) return 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white';
  if (score >= 75) return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white';
  return 'bg-gradient-to-r from-red-500 to-rose-600 text-white';
};

export const getInSITE22ScoreLabel = (score: number) => {
  if (score >= 90) return 'EXCELLENT';
  if (score >= 85) return 'GOOD';
  if (score >= 75) return 'FAIR';
  return 'NEEDS IMPROVEMENT';
};
