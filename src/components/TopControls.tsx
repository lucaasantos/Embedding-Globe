import { Eye, EyeOff, RotateCcw, Trash2, Waypoints } from 'lucide-react';
import { useEmbeddingStore } from '../store/useEmbeddingStore';

export const TopControls = () => {
  const labelsVisible = useEmbeddingStore((state) => state.labelsVisible);
  const vectorsVisible = useEmbeddingStore((state) => state.vectorsVisible);
  const toggleLabels = useEmbeddingStore((state) => state.toggleLabels);
  const toggleVectors = useEmbeddingStore((state) => state.toggleVectors);
  const clearWords = useEmbeddingStore((state) => state.clearWords);
  const resetCamera = useEmbeddingStore((state) => state.resetCamera);
  const hasWords = useEmbeddingStore((state) => state.words.length > 0);

  return (
    <div className="grid grid-cols-4 gap-2">
      <button
        type="button"
        onClick={resetCamera}
        title="Reset camera"
        className="grid h-10 place-items-center rounded-md border border-line bg-field text-slate-200 transition hover:border-signal/70 hover:text-white"
      >
        <RotateCcw className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={toggleLabels}
        title={labelsVisible ? 'Hide labels' : 'Show labels'}
        className="grid h-10 place-items-center rounded-md border border-line bg-field text-slate-200 transition hover:border-signal/70 hover:text-white"
      >
        {labelsVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
      </button>
      <button
        type="button"
        onClick={toggleVectors}
        title={vectorsVisible ? 'Hide vectors' : 'Show vectors'}
        className="grid h-10 place-items-center rounded-md border border-line bg-field text-slate-200 transition hover:border-signal/70 hover:text-white"
      >
        <Waypoints className={vectorsVisible ? 'h-4 w-4' : 'h-4 w-4 opacity-40'} />
      </button>
      <button
        type="button"
        onClick={clearWords}
        disabled={!hasWords}
        title="Clear all words"
        className="grid h-10 place-items-center rounded-md border border-line bg-field text-slate-200 transition hover:border-coral/70 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};
