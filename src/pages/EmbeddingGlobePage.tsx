import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';
import { GlobeScene } from '../components/GlobeScene';
import { Sidebar } from '../components/Sidebar';
import { TopControls } from '../components/TopControls';
import { WordInput } from '../components/WordInput';
import { embeddingModelInfo } from '../models/modelInfo';

export const EmbeddingGlobePage = () => {
  return (
    <main className="grid h-full grid-cols-1 overflow-hidden text-slate-100 lg:grid-cols-[minmax(320px,380px)_1fr]">
      <aside className="z-10 flex min-h-0 flex-col border-r border-line/80 bg-panel/92 backdrop-blur-xl">
        <div className="border-b border-line px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-md border border-signal/40 bg-signal/10 shadow-glow">
              <BrainCircuit className="h-5 w-5 text-signal" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-normal text-white">Embedding Globe</h1>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">{embeddingModelInfo.id}</p>
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4 p-5">
          <WordInput />
          <TopControls />
          <Sidebar />
        </div>
      </aside>

      <section className="relative min-h-[460px] overflow-hidden">
        <GlobeScene />
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-3 rounded-md border border-white/10 bg-black/28 px-4 py-3 text-xs text-slate-300 backdrop-blur-md"
        >
          <span>Local inference</span>
          <span className="h-1 w-1 rounded-full bg-signal" />
          <span>{embeddingModelInfo.dimensions}D embeddings</span>
          <span className="h-1 w-1 rounded-full bg-signal" />
          <span>PCA to X/Y/Z</span>
          <span className="h-1 w-1 rounded-full bg-signal" />
          <span>Equal vector radius</span>
        </motion.div>
      </section>
    </main>
  );
};
