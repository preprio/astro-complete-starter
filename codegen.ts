import 'dotenv/config';
import type { CodegenConfig } from '@graphql-codegen/cli';
import { preprIds } from '@preprio/toolkit/codegen';

const config: CodegenConfig = {
  overwrite: true,
  schema: process.env.PREPR_GRAPHQL_URL,
  documents: ['src/queries/**/*.graphql'],
  generates: {
    'src/gql/': {
      preset: 'client',
      // Selects `_id` wherever the schema has one, so live preview and
      // click-to-edit can find every item and component.
      documentTransforms: [preprIds],
      presetConfig: { fragmentMasking: false },
      // Astro's strict tsconfig enables verbatimModuleSyntax.
      config: { useTypeImports: true },
    },
    './graphql.schema.json': { plugins: ['introspection'] },
  },
};

export default config;
