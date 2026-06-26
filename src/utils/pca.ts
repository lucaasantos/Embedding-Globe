import { PCA } from 'ml-pca';
import type { ProjectionResult, Vector3Tuple, WordEmbedding } from '../types/embedding';

const normalizeToRadius = (vector: Vector3Tuple, radius: number): Vector3Tuple => {
  const magnitude = Math.hypot(vector[0], vector[1], vector[2]) || 1;
  return [(vector[0] / magnitude) * radius, (vector[1] / magnitude) * radius, (vector[2] / magnitude) * radius];
};

const fallbackDirectionFromEmbedding = (embedding: number[], index: number): Vector3Tuple => {
  const offset = index * 17;
  return [
    embedding[offset % embedding.length] || 0.31,
    embedding[(offset + 11) % embedding.length] || 0.47,
    embedding[(offset + 29) % embedding.length] || 0.73,
  ];
};

export const projectEmbeddingsToSphere = (words: WordEmbedding[], radius: number): ProjectionResult[] => {
  if (words.length === 0) {
    return [];
  }

  // PCA dimensionality reduction converts high-dimensional transformer embeddings
  // into up to three principal components. Those components define direction only.
  if (words.length >= 2) {
    const matrix = words.map((entry) => entry.embedding);
    const componentCount = Math.min(3, words.length - 1, matrix[0]?.length ?? 3);

    try {
      const pca = new PCA(matrix, { center: true, scale: false });
      const projected = pca.predict(matrix, { nComponents: componentCount }).to2DArray();

      return words.map((entry, index) => {
        const row = projected[index] ?? [];
        const direction: Vector3Tuple = [
          row[0] ?? fallbackDirectionFromEmbedding(entry.embedding, index)[0],
          row[1] ?? fallbackDirectionFromEmbedding(entry.embedding, index)[1],
          row[2] ?? fallbackDirectionFromEmbedding(entry.embedding, index)[2],
        ];

        return { id: entry.id, position: normalizeToRadius(direction, radius) };
      });
    } catch {
      // Very small or numerically repetitive samples can make PCA unstable.
      // The fallback still uses real embedding values until more words are added.
    }
  }

  return words.map((entry, index) => ({
    id: entry.id,
    position: normalizeToRadius(fallbackDirectionFromEmbedding(entry.embedding, index), radius),
  }));
};
