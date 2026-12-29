/** Binds a single native-scroll WebGL sequence. The returned function releases its GPU resources and listeners. */
export function mountRibbon(root: HTMLElement): () => void;
export function createPageMark(canvas: HTMLCanvasElement, signal: AbortSignal):
  Promise<{ draw: (progress: number) => void; dispose: () => void } | null>;
