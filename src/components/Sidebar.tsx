import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEmbeddingStore } from '../store/useEmbeddingStore';

const formatCoordinate = (value: number) => value.toFixed(2);

export const Sidebar = () => {
  const words = useEmbeddingStore((state) => state.words);
  const removeWord = useEmbeddingStore((state) => state.removeWord);

  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-200">Projected words</h2>
        <span className="rounded-md border border-line px-2 py-1 font-mono text-xs text-slate-400">{words.length}</span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto pr-1 scrollbar-thin">
        {words.length === 0 ? (
          <div className="rounded-md border border-dashed border-line bg-field/55 p-4 text-sm leading-6 text-slate-400">
            Add a word to generate its local embedding and place its vector on the globe.
          </div>
        ) : null}

        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {words.map((entry) => (
              <motion.article
                key={entry.id}
                layout
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="rounded-md border border-line bg-field p-3"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: entry.color }} />
                    <h3 className="truncate text-sm font-semibold text-white">{entry.word}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeWord(entry.id)}
                    title={`Remove ${entry.word}`}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-slate-400 transition hover:bg-coral/14 hover:text-coral"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <dl className="grid grid-cols-3 gap-2 font-mono text-xs">
                  <div className="rounded bg-black/18 p-2">
                    <dt className="text-slate-500">X</dt>
                    <dd className="mt-1 text-slate-200">{formatCoordinate(entry.position[0])}</dd>
                  </div>
                  <div className="rounded bg-black/18 p-2">
                    <dt className="text-slate-500">Y</dt>
                    <dd className="mt-1 text-slate-200">{formatCoordinate(entry.position[1])}</dd>
                  </div>
                  <div className="rounded bg-black/18 p-2">
                    <dt className="text-slate-500">Z</dt>
                    <dd className="mt-1 text-slate-200">{formatCoordinate(entry.position[2])}</dd>
                  </div>
                </dl>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
