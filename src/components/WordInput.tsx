import { FormEvent } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWordSubmission } from '../hooks/useWordSubmission';

export const WordInput = () => {
  const { input, setInput, submitWord, isLoading, error } = useWordSubmission();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitWord();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={onSubmit}
      className="space-y-3"
    >
      <label htmlFor="word-input" className="text-sm font-medium text-slate-200">
        English word
      </label>
      <div className="flex gap-2">
        <input
          id="word-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="gravity"
          disabled={isLoading}
          className="h-11 min-w-0 flex-1 rounded-md border border-line bg-field px-3 text-sm text-white outline-none transition focus:border-signal focus:ring-2 focus:ring-signal/20 disabled:cursor-wait disabled:opacity-70"
        />
        <button
          type="submit"
          disabled={isLoading}
          title="Add word"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-signal text-slate-950 transition hover:bg-[#7cf3dc] disabled:cursor-wait disabled:opacity-70"
        >
          {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
        </button>
      </div>
      {error ? <p className="text-sm text-coral">{error}</p> : null}
      <p className="text-xs leading-5 text-slate-400">
        The first word downloads the local embedding model into the browser cache.
      </p>
    </motion.form>
  );
};
