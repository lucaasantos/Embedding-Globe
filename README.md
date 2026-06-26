# Embedding Globe

Embedding Globe is a local browser application for visualizing English word embeddings as equal-length vectors from the center of a 3D globe.

The app uses React, TypeScript, Vite, Three.js, React Three Fiber, React Drei, Transformers.js, PCA, Zustand, Framer Motion, Lucide React, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

The first submitted word downloads `Xenova/all-MiniLM-L6-v2` into the browser cache. Embeddings are generated locally in the browser; no backend or external inference API is required.

## Project structure

```text
src/
├── assets/
├── components/
├── hooks/
├── models/
├── pages/
├── services/
├── store/
├── types/
└── utils/
```
