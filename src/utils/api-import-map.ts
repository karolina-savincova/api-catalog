import exampleOneApiContent from '../apis/example-api-1.json' with { type: 'json' };
import exampleTwoApiContent from '../apis/example-api-2.json' with { type: 'json' };
import hangmanApiContent from '../apis/hangman.json' with { type: 'json' };

import type { OpenAPISchema } from '../models';

/**
 * Maps API filenames (used as `apiId`) to their imported OpenAPI specification objects.
 */
export const APIS_MAP: Record<string, OpenAPISchema> = {
  'example-api-1': exampleOneApiContent,
  'example-api-2': exampleTwoApiContent,
  hangman: hangmanApiContent,
};
