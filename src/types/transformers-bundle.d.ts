declare module '@xenova/transformers/dist/transformers.min.js' {
  export const env: {
    allowLocalModels: boolean;
    allowRemoteModels: boolean;
    backends?: {
      onnx?: {
        wasm?: {
          numThreads?: number;
          wasmPaths?: string;
        };
      };
    };
  };

  export function pipeline(task: string, model: string): Promise<unknown>;
}
