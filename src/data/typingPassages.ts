import { TYPING_PASSAGES } from './typing/passages.ts';
import type { Difficulty } from './typing/passages.ts';
import { validateTypingDataset } from './typing/validate.ts';

export type { Difficulty, TypingPassage } from './typing/passages';
export type Duration = 15 | 30 | 60 | 180;

export interface DurationOption {
  value: Duration;
  label: string;
}

export const DURATION_OPTIONS: DurationOption[] = [
  { value: 15, label: '15 SEC' },
  { value: 30, label: '30 SEC' },
  { value: 60, label: '1 MIN' },
  { value: 180, label: '3 MIN' },
];

export const DIFFICULTY_OPTIONS: { value: Difficulty; label: string; description: string }[] = [
  { value: 'easy', label: 'EASY', description: 'Everyday subjects, short sentences, and familiar words.' },
  { value: 'medium', label: 'MEDIUM', description: 'Longer sentences with varied vocabulary and moderate punctuation.' },
  { value: 'hard', label: 'HARD', description: 'Technical concepts, advanced vocabulary, numbers, and punctuation.' },
];

export const BENCHMARKS: Record<Difficulty, Record<Duration, number>> = {
  easy: { 15: 114, 30: 105, 60: 80, 180: 85 },
  medium: { 15: 65, 30: 76, 60: 71, 180: 76 },
  hard: { 15: 55, 30: 50, 60: 49, 180: 53 },
};

export function getBenchmark(difficulty: Difficulty, duration: Duration): number {
  return BENCHMARKS[difficulty]?.[duration] ?? 76;
}

export const PASSAGES: Record<Difficulty, string[]> = {
  easy: TYPING_PASSAGES.easy.map(({ text }) => text),
  medium: TYPING_PASSAGES.medium.map(({ text }) => text),
  hard: TYPING_PASSAGES.hard.map(({ text }) => text),
};

export const PASSAGE_COUNTS: Record<Difficulty, number> = {
  easy: TYPING_PASSAGES.easy.length,
  medium: TYPING_PASSAGES.medium.length,
  hard: TYPING_PASSAGES.hard.length,
};

const datasetErrors = validateTypingDataset();
if (datasetErrors.length > 0) {
  throw new Error(`Typing passage dataset validation failed:\n${datasetErrors.join('\n')}`);
}

type PassageBag = { remaining: typeof TYPING_PASSAGES.easy; lastId: string | null };
const bags: Record<Difficulty, PassageBag> = {
  easy: { remaining: [], lastId: null },
  medium: { remaining: [], lastId: null },
  hard: { remaining: [], lastId: null },
};

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export function getNextPassage(difficulty: Difficulty, avoidText?: string): string {
  const bag = bags[difficulty];
  if (bag.remaining.length === 0) {
    bag.remaining = shuffle(TYPING_PASSAGES[difficulty]);
    const first = bag.remaining[bag.remaining.length - 1];
    if (first?.id === bag.lastId && bag.remaining.length > 1) {
      [bag.remaining[0], bag.remaining[bag.remaining.length - 1]] = [
        bag.remaining[bag.remaining.length - 1],
        bag.remaining[0],
      ];
    }
  }

  if (bag.remaining.length > 1 && bag.remaining[bag.remaining.length - 1]?.text === avoidText) {
    [bag.remaining[0], bag.remaining[bag.remaining.length - 1]] = [
      bag.remaining[bag.remaining.length - 1],
      bag.remaining[0],
    ];
  }

  const next = bag.remaining.pop();
  if (!next) return '';
  bag.lastId = next.id;
  return next.text;
}

export function extendPassageQueue(
  currentPassage: string,
  difficulty: Difficulty,
  typedCharacters: number,
  minimumRemainingCharacters = 180,
): string {
  const continuations: string[] = [];
  let availableCharacters = currentPassage.length;
  while (availableCharacters - typedCharacters < minimumRemainingCharacters) {
    const continuation = getNextPassage(difficulty);
    if (!continuation) break;
    continuations.push(continuation);
    availableCharacters += continuation.length + 1;
  }
  return continuations.length > 0 ? `${currentPassage} ${continuations.join(' ')}` : currentPassage;
}

/** Backwards-compatible alias for callers that previously requested a random passage. */
export function getRandomPassage(difficulty: Difficulty, lastPassage?: string): string {
  return getNextPassage(difficulty, lastPassage);
}
