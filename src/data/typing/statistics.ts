import type { Difficulty } from './passages';
import type { Duration } from '../typingPassages';

const STORAGE_KEY = 'janelie-portfolio.typing-stats.v1';

export interface TypingRaceRecord {
  id: string;
  date: string;
  difficulty: Difficulty;
  duration: Duration;
  wpm: number;
  accuracy: number;
  won: boolean;
}

export interface TypingStatistics {
  totalRaces: number;
  racesWon: number;
  totalWpm: number;
  bestWpm: number;
  bestAccuracy: number;
  records: Record<string, number>;
  recent: TypingRaceRecord[];
}

export const EMPTY_TYPING_STATISTICS: TypingStatistics = {
  totalRaces: 0,
  racesWon: 0,
  totalWpm: 0,
  bestWpm: 0,
  bestAccuracy: 0,
  records: {},
  recent: [],
};

export function readTypingStatistics(): TypingStatistics {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return EMPTY_TYPING_STATISTICS;
    const value: unknown = JSON.parse(stored);
    if (!value || typeof value !== 'object') return EMPTY_TYPING_STATISTICS;
    const candidate = value as Partial<TypingStatistics>;
    if (
      !Number.isFinite(candidate.totalRaces) ||
      !Number.isFinite(candidate.racesWon) ||
      !Number.isFinite(candidate.totalWpm) ||
      !Number.isFinite(candidate.bestWpm) ||
      !Number.isFinite(candidate.bestAccuracy) ||
      !candidate.records || typeof candidate.records !== 'object' ||
      !Array.isArray(candidate.recent)
    ) return EMPTY_TYPING_STATISTICS;

    const records = Object.fromEntries(
      Object.entries(candidate.records).filter((entry): entry is [string, number] =>
        typeof entry[0] === 'string' && typeof entry[1] === 'number' && Number.isFinite(entry[1]) && entry[1] >= 0,
      ),
    );
    const recent = candidate.recent.filter((record): record is TypingRaceRecord => {
      if (!record || typeof record !== 'object') return false;
      const item = record as TypingRaceRecord;
      return typeof item.id === 'string' && typeof item.date === 'string' &&
        ['easy', 'medium', 'hard'].includes(item.difficulty) &&
        [15, 30, 60, 180].includes(item.duration) &&
        Number.isFinite(item.wpm) && item.wpm >= 0 &&
        Number.isFinite(item.accuracy) && item.accuracy >= 0 && item.accuracy <= 100 &&
        typeof item.won === 'boolean';
    });

    return {
      totalRaces: Math.max(0, candidate.totalRaces ?? 0),
      racesWon: Math.max(0, candidate.racesWon ?? 0),
      totalWpm: Math.max(0, candidate.totalWpm ?? 0),
      bestWpm: Math.max(0, candidate.bestWpm ?? 0),
      bestAccuracy: Math.max(0, Math.min(100, candidate.bestAccuracy ?? 0)),
      records,
      recent: recent.slice(0, 5),
    };
  } catch {
    return EMPTY_TYPING_STATISTICS;
  }
}

export function saveTypingRace(
  previous: TypingStatistics,
  race: Omit<TypingRaceRecord, 'id' | 'date'>,
): TypingStatistics {
  const recordKey = `${race.difficulty}-${race.duration}`;
  const next: TypingStatistics = {
    totalRaces: previous.totalRaces + 1,
    racesWon: previous.racesWon + Number(race.won),
    totalWpm: previous.totalWpm + race.wpm,
    bestWpm: Math.max(previous.bestWpm, race.wpm),
    bestAccuracy: Math.max(previous.bestAccuracy, race.accuracy),
    records: {
      ...previous.records,
      [recordKey]: Math.max(previous.records[recordKey] ?? 0, race.wpm),
    },
    recent: [
      { ...race, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, date: new Date().toISOString() },
      ...previous.recent,
    ].slice(0, 5),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage may be unavailable or full; the in-memory result remains usable.
  }
  return next;
}

export function clearTypingStatistics(): TypingStatistics {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Keep the visible reset action usable even when storage is unavailable.
  }
  return EMPTY_TYPING_STATISTICS;
}
