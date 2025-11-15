export type QueryType = 'company' | 'person';

export type ResponseType = 'boolean' | 'specific' | 'contextual';

export interface Query {
  type: QueryType;
  input: string;
  question: string;
}

export interface Source {
  url: string;
  title?: string;
  snippet?: string;
  date?: string;
}

export interface MagicVariable {
  name: string;
  value: string | boolean | number | null;
  type: ResponseType;
  confidence?: number;
  sources: Source[];
  reasoning?: string;
}

export interface ResearchResponse {
  query: Query;
  variables: MagicVariable[];
  rawData?: any;
}

