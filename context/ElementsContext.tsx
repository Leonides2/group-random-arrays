import { createContext } from "react";

export interface ElementsContextType {
  elements: string[][];
  setElements: (elements: string[][]) => void;
  reorderElements: (fromIndex: number, toIndex: number) => void;
  ordedElements?: string[][];
  setOrdedElements: (elements: string[][]) => void;
  generateOrderedElements?: () => void;
}

export const ElementsContext = createContext<ElementsContextType | undefined>(undefined);