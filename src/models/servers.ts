export type ServersSchema = {
  url: string;
  description?: string;
  name?: string;
  variables?: Record<string, VariablesSchema>;
};

export type VariablesSchema = {
  enum?: [string];
  default: string;
  description?: string;
};
