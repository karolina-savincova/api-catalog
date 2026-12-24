export type PathSchema = {
  [key: string]: PathDetailSchema | undefined;
};

export type PathDetailSchema = {
  $ref?: string;
  summary?: string;
  description?: string;
  get?: object;
  put?: object;
  post?: object;
  delete?: object;
  options?: object;
  head?: object;
  patch?: object;
  trace?: object;
  query?: object;
  additionalOperations?: Record<string, object>;
  servers?: [object];
  parameters?: object[];
};
