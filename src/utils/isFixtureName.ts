import type { FixtureName } from '../types';

export function isFixtureName(value: string): value is FixtureName {
  return value === 'valid' || value === 'invalid' || value === 'empty';
}
