export type ParametersSchema = {
  name: string;
  in: string;
  description?: string;
  required?: boolean;
  deprecated?: boolean;
  example?: unknown;
  examples?: Record<string, object>;
};
