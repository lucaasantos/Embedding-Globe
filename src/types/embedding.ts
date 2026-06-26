export type Vector3Tuple = [number, number, number];

export interface WordEmbedding {
  id: string;
  word: string;
  embedding: number[];
  position: Vector3Tuple;
  color: string;
  createdAt: number;
}

export interface ProjectionResult {
  id: string;
  position: Vector3Tuple;
}
