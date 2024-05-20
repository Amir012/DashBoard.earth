import { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  generates: {
    "./graphql/__generated__/apiClient1/": {
      preset: "client",
      schema: ["https://api.dbe.la/graphql", "modules/client-schema.graphql"],
      plugins: [],
      presetConfig: {
        gqlTagName: "gql",
      },
      documents: ["modules/**/*.{ts,tsx}"],
    },
    "./graphql/__generated__/apiClient2/": {
      preset: "client",
      schema: "https://stage-dbe.dbe.la/graphql",
      plugins: [],
      presetConfig: {
        gqlTagName: "gql",
      },
      documents: ["modules2/**/*.{ts,tsx}"],
    },
  },
  ignoreNoDocuments: true,
};

export default config;
