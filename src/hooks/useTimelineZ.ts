import { useCallback, useMemo } from 'react';

const YEAR_INTERVALS = [
  { start: 2100, end: -100, yearLength: 0.3 },
  { start: -100, end: -500, yearLength: 0.2 },
  { start: -500, end: -1000, yearLength: 0.1 },
  { start: -1000, end: -5000, yearLength: 0.025 },
  { start: -5000, end: -5e6, yearLength: 0.0002 }
];

const YEAR_ZERO_OFFSETS = [
  0, -50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50
];

const BASE_OFFSET = 1900 * 0.2 + 100 * 0.3 + 50 * 0.4 + 50 * 0.8;

export function useTimelineZ() {
  const mapYearToZ = useCallback((year: number = 0, applyOffset: boolean = false, offsetIndex: number = 0) => {
    let targetYear = year;
    if (year === 0 && applyOffset) {
      targetYear += YEAR_ZERO_OFFSETS[offsetIndex % YEAR_ZERO_OFFSETS.length];
    }

    let accumulatedZ = 0;
    for (const interval of YEAR_INTERVALS) {
      if (targetYear > interval.start) {
        break;
      }
      const distance = Math.min(interval.start - interval.end, interval.start - targetYear);
      accumulatedZ += distance * interval.yearLength;
    }

    return BASE_OFFSET - accumulatedZ;
  }, []);

  return { mapYearToZ };
}
