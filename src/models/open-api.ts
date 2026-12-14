import type { InfoSchema } from './info';
import type { ServersSchema } from './servers';

export type OpenAPISchema = {
  openapi: string;
  info: InfoSchema;
  servers?: ServersSchema[];
  paths?: object;
  tags?: object;
  components?: object;
};
