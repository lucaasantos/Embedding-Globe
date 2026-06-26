const PALETTE = ['#5be4c7', '#f7c766', '#ff8066', '#7db7ff', '#d58cff', '#93e572', '#ff9bb3'];

export const colorForWord = (word: string) => {
  const hash = Array.from(word).reduce((total, char) => total + char.charCodeAt(0), 0);
  return PALETTE[hash % PALETTE.length];
};
