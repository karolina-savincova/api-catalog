import type { InfoSchema } from './info';
import type { PathSchema } from './path';
import type { ServersSchema } from './servers';
import type { ExternalDocsShema } from './external-docs';
import type { TagSchema } from './tags';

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
  tags?: TagSchema[];
  externalDocs?: ExternalDocsShema;
};
