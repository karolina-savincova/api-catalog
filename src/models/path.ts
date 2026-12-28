import type { MethodDetailSchema } from './method';
import type { ServersSchema } from './servers';

export type PathSchema = {
  [key: string]: PathDetailSchema | undefined;
};

export type PathDetailSchema = {
  $ref?: string;
  summary?: string;
  description?: string;
  get?: MethodDetailSchema;
  put?: MethodDetailSchema;
  post?: MethodDetailSchema;
  delete?: MethodDetailSchema;
  options?: MethodDetailSchema;
  head?: MethodDetailSchema;
  patch?: MethodDetailSchema;
  trace?: MethodDetailSchema;
  query?: MethodDetailSchema;
  additionalOperations?: Record<string, object>;
  servers?: ServersSchema[];
  parameters?: object[];
};
