import { useState } from 'react';
import type { IUseSelection } from '../types';

export function useSelection(): IUseSelection {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const select = (id: string) => {
    setSelectedId(id);
  };

  const reset = () => {
    setSelectedId(null);
  };

  return { selectedId, select, reset };
}
