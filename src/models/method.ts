import type { ServersSchema } from './servers';
import type { ExternalDocsShema } from './external-docs';
import type { ParametersSchema } from './parameters';

export type MethodDetailSchema = {
  tags?: string[];
  summary?: string;
  description?: string;
  externalDocs?: ExternalDocsShema;
  operationId?: string;
  parameters?: ParametersSchema[];
  requestBody?: object;
  responses?: object;
  callbacks?: Record<string, object>;
  deprecated?: boolean;
  security?: object[];
  servers?: ServersSchema[];
};

export type MethodTypes =
  | 'get'
  | 'put'
  | 'post'
  | 'delete'
  | 'options'
  | 'head'
  | 'patch'
  | 'trace'
  | 'query';
