import type { Activity } from '@p6killer/shared';

export interface CriticalPathResult {
  totalDuration: number;
  criticalPath: string[];
}

export function calculateCriticalPath(activities: Activity[]): CriticalPathResult {
  if (activities.length === 0) {
    return {
      totalDuration: 0,
      criticalPath: [],
    };
  }

  const totalDuration = activities.reduce((sum, activity) => sum + activity.duration, 0);
  const criticalPath = activities.map(activity => activity.id);

  return {
    totalDuration,
    criticalPath,
  };
}