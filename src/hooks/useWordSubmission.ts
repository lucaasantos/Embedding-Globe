import { useState } from 'react';
import { generateEmbedding } from '../services/embeddingService';
import { useEmbeddingStore } from '../store/useEmbeddingStore';

const WORD_PATTERN = /^[a-zA-Z][a-zA-Z-]*$/;

export const useWordSubmission = () => {
  const addWord = useEmbeddingStore((state) => state.addWord);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitWord = async () => {
    const word = input.trim();
    if (!WORD_PATTERN.test(word)) {
      setError('Use one English word, letters and hyphens only.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const embedding = await generateEmbedding(word);
      addWord(word, embedding);
      setInput('');
    } catch {
      setError('The local embedding model could not load. Check your connection for the first download.');
    } finally {
      setIsLoading(false);
    }
  };

  return { input, setInput, submitWord, isLoading, error };
};
