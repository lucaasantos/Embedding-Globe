import { create } from 'zustand';
import type { WordEmbedding } from '../types/embedding';
import { projectEmbeddingsToSphere } from '../utils/pca';
import { colorForWord } from '../utils/color';

interface EmbeddingState {
  words: WordEmbedding[];
  labelsVisible: boolean;
  vectorsVisible: boolean;
  cameraResetKey: number;
  addWord: (word: string, embedding: number[]) => void;
  removeWord: (id: string) => void;
  clearWords: () => void;
  toggleLabels: () => void;
  toggleVectors: () => void;
  resetCamera: () => void;
}

const withUpdatedProjection = (words: WordEmbedding[]): WordEmbedding[] => {
  const projections = projectEmbeddingsToSphere(words, 3.2);
  return words.map((entry) => ({
    ...entry,
    position: projections.find((item) => item.id === entry.id)?.position ?? entry.position,
  }));
};

export const useEmbeddingStore = create<EmbeddingState>((set) => ({
  words: [],
  labelsVisible: true,
  vectorsVisible: true,
  cameraResetKey: 0,
  addWord: (word, embedding) =>
    set((state) => {
      const normalizedWord = word.trim().toLowerCase();
      if (!normalizedWord || state.words.some((entry) => entry.word === normalizedWord)) {
        return state;
      }

      const nextWords: WordEmbedding[] = [
        ...state.words,
        {
          id: crypto.randomUUID(),
          word: normalizedWord,
          embedding,
          position: [0, 0, 0],
          color: colorForWord(normalizedWord),
          createdAt: Date.now(),
        },
      ];

      // State management keeps the raw embeddings and the current PCA projection together,
      // so every add/remove action immediately refreshes the 3D coordinates.
      return { words: withUpdatedProjection(nextWords) };
    }),
  removeWord: (id) =>
    set((state) => ({
      words: withUpdatedProjection(state.words.filter((entry) => entry.id !== id)),
    })),
  clearWords: () => set({ words: [] }),
  toggleLabels: () => set((state) => ({ labelsVisible: !state.labelsVisible })),
  toggleVectors: () => set((state) => ({ vectorsVisible: !state.vectorsVisible })),
  resetCamera: () => set((state) => ({ cameraResetKey: state.cameraResetKey + 1 })),
}));
