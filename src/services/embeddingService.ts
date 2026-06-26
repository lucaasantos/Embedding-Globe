import { env, pipeline } from '@xenova/transformers/dist/transformers.min.js';

env.allowLocalModels = false;
env.allowRemoteModels = true;
if (env.backends?.onnx?.wasm) {
  env.backends.onnx.wasm.numThreads = Math.min(4, navigator.hardwareConcurrency || 4);
}

type FeatureExtractionPipeline = (
  input: string,
  options: { pooling: 'mean'; normalize: true },
) => Promise<{ data: Float32Array | number[] }>;

let extractorPromise: Promise<FeatureExtractionPipeline> | null = null;

const getExtractor = () => {
  if (!extractorPromise) {
    // Embedding generation runs entirely in the browser with Transformers.js.
    // The MiniLM model is downloaded once by the browser cache and no backend API is used.
    extractorPromise = pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2') as Promise<FeatureExtractionPipeline>;
  }

  return extractorPromise;
};

export const generateEmbedding = async (word: string): Promise<number[]> => {
  const extractor = await getExtractor();
  const output = await extractor(word, { pooling: 'mean', normalize: true });
  return Array.from(output.data as Float32Array);
};
