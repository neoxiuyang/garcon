import { describe, expect, test } from 'bun:test';
import { CLAUDE_MODELS } from '../models.ts';

describe('CLAUDE_MODELS', () => {
  test('exposes Fable 5.1 as the default while retaining explicit and alias options', () => {
    expect(CLAUDE_MODELS.DEFAULT).toBe('claude-fable-5-1');
    expect(CLAUDE_MODELS.OPTIONS).toContainEqual({
      value: 'claude-fable-5-1',
      label: 'Fable 5.1',
      supportsImages: true,
    });
    expect(CLAUDE_MODELS.OPTIONS).toContainEqual({
      value: 'claude-fable-5-1[1m]',
      label: 'Fable 5.1 (1M context)',
      supportsImages: true,
    });
    expect(CLAUDE_MODELS.OPTIONS).toContainEqual({
      value: 'claude-opus-5',
      label: 'Opus 5',
      supportsImages: true,
    });
    expect(CLAUDE_MODELS.OPTIONS).toContainEqual({
      value: 'fable',
      label: 'Fable (latest)',
      supportsImages: true,
    });
    expect(CLAUDE_MODELS.OPTIONS).toContainEqual({
      value: 'opus',
      label: 'Opus',
      supportsImages: true,
    });
  });
});