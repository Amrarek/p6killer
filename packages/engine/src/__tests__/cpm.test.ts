import { describe, it, expect } from 'vitest';
import { calculateCriticalPath } from '../cpm';
import type { Activity } from '@p6killer/shared';

describe('CPM Calculator', () => {
  it('should calculate critical path for simple activities', () => {
    const activities: Activity[] = [
      { id: '1', name: 'Task A', duration: 5 },
      { id: '2', name: 'Task B', duration: 3 },
      { id: '3', name: 'Task C', duration: 2 },
    ];

    const result = calculateCriticalPath(activities);

    expect(result).toBeDefined();
    expect(result.totalDuration).toBe(10);
    expect(result.criticalPath).toEqual(['1', '2', '3']);
  });

  it('should handle single activity', () => {
    const activities: Activity[] = [
      { id: '1', name: 'Single Task', duration: 7 },
    ];

    const result = calculateCriticalPath(activities);

    expect(result.totalDuration).toBe(7);
    expect(result.criticalPath).toEqual(['1']);
  });

  it('should handle empty activities array', () => {
    const activities: Activity[] = [];

    const result = calculateCriticalPath(activities);

    expect(result.totalDuration).toBe(0);
    expect(result.criticalPath).toEqual([]);
  });
});