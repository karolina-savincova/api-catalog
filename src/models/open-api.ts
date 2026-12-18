import type { InfoSchema } from './info';
import type { ServersSchema } from './servers';

export type OpenAPISchema = {
  openapi: string;
  $self?: string;
  info: InfoSchema;
  jsonSchemaDialect?: string;
  servers?: ServersSchema[];
  paths?: object;
  webhooks?: Record<string, object>;
  components?: object;
  security?: [object];
  tags?: [object];
  externalDocs?: object;
};
