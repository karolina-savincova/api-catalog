import type { InfoSchema } from './info';
import type { PathSchema } from './path';
import type { ServersSchema } from './servers';
import type { ExternalDocsShema } from './external-docs';

export type OpenAPISchema = {
  openapi: string;
  $self?: string;
  info: InfoSchema;
  jsonSchemaDialect?: string;
  servers?: ServersSchema[];
  paths?: PathSchema;
  webhooks?: Record<string, object>;
  components?: object;
  security?: object[];
  tags?: object[];
  externalDocs?: ExternalDocsShema;
};
