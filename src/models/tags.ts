import type { ExternalDocsShema } from './external-docs';

export type TagSchema = {
  name: string;
  summary?: string;
  description?: string;
  externalDocs?: ExternalDocsShema;
  parent?: string;
  kind?: string;
};
