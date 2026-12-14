/* Formas dos dados editoriais do LASTRO. Renomear um campo aqui
   faz o editor apontar todos os usos que quebram. */

export interface Source {
  name: string;
  url: string;
}

export type NodeKind = 'person' | 'event' | 'work' | 'law' | 'place' | 'movement' | string;

export interface CatalogNode {
  id: string;
  title: string;
  kind: NodeKind;
  date: string;
  group: string;
  summary?: string;
  detail?: string;
  sources?: string[];
  [key: string]: any;
}

export interface CatalogEdge {
  from: string;
  to: string;
  relation: string;
  [key: string]: any;
}

export interface Metric {
  id: string;
  label?: string;
  value: number;
  population: string;
  [key: string]: any;
}

export interface Catalog {
  nodes: CatalogNode[];
  edges: CatalogEdge[];
  metrics: Metric[];
  routes: Record<string, string[]>;
  sources: Record<string, Source>;
  search(query: string, topic: string): CatalogNode[];
  neighbors(id: string): Array<{ id: string; relation: string }>;
  [key: string]: any;
}
