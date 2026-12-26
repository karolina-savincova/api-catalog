import type { ServersSchema } from './servers';

export type MethodDetailSchema = {
  tags?: string[];
  summary?: string;
  description?: string;
  externalDocs?: ExternalDocsShema;
  operationId?: string;
  parameters?: object[];
  requestBody?: object;
  responses?: object;
  callbacks?: Record<string, object>;
  deprecated?: boolean;
  security?: object[];
  servers?: ServersSchema[];
};

export type ExternalDocsShema = {
  description?: string;
  url: string;
};
