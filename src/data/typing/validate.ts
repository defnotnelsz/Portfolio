import { TYPING_PASSAGES } from './passages.ts';

const SUPPORTED_CHARACTERS = /^[\x20-\x7E\n\r\t]+$/;

export function validateTypingDataset(): string[] {
  const errors: string[] = [];
  const allIds = new Set<string>();
  const allTexts = new Set<string>();

  for (const [difficulty, passages] of Object.entries(TYPING_PASSAGES)) {
    if (passages.length < 100) errors.push(`${difficulty} has ${passages.length} passages; expected at least 100.`);
    const difficultyIds = new Set<string>();
    const difficultyTexts = new Set<string>();

    for (const passage of passages) {
      const normalized = passage.text.trim().replace(/\s+/g, ' ').toLowerCase();
      const wordCount = passage.text.trim().split(/\s+/).length;
      if (!passage.text.trim()) errors.push(`${passage.id} has empty text.`);
      if (!passage.category.trim()) errors.push(`${passage.id} has no category.`);
      if (!SUPPORTED_CHARACTERS.test(passage.text)) errors.push(`${passage.id} contains an unsupported character.`);
      if (passage.wordCount !== wordCount) errors.push(`${passage.id} has an incorrect word count.`);
      if (passage.difficulty !== difficulty) errors.push(`${passage.id} is in the wrong difficulty pool.`);
      if (allIds.has(passage.id) || difficultyIds.has(passage.id)) errors.push(`Duplicate passage id: ${passage.id}.`);
      if (allTexts.has(normalized) || difficultyTexts.has(normalized)) errors.push(`Duplicate normalized passage: ${passage.id}.`);
      allIds.add(passage.id);
      difficultyIds.add(passage.id);
      allTexts.add(normalized);
      difficultyTexts.add(normalized);
    }
  }

  if (allIds.size < 300) errors.push(`Dataset has ${allIds.size} unique ids; expected at least 300.`);
  return errors;
}
