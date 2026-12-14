/* Globais editoriais publicados pelos módulos de dados (padrão atual do site).
   A tipagem forte do catálogo vive em types.ts; estes globais são a ponte. */
import type { Catalog } from './types';

declare global {
  interface Window {
    LastroCatalog: Catalog;
    LastroTimeline: any;
    LastroThread: any;
    LastroFuture: any;
  }
  const module: any;
  function require(id: string): any;
}

export {};
