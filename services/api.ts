import { ApolloClient, ApolloLink, InMemoryCache, from } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { onError } from "@apollo/client/link/error";
import { GraphQLError } from "graphql";
import { ACCESS_TOKEN, storageService } from "./storage";
// @ts-expect-error Could not find a declaration file for module 'apollo-upload-client'. Current @type is empty
import { createUploadLink } from "apollo-upload-client";
import Config from "react-native-config";

const httpLink = createUploadLink({
  uri: Config.BACKEND_URL,
  // uri: "https://api.stage.dbe.la/graphql", // Stage Build
  // uri: "https://api.dbe.la/graphql", // Prod Build
  // uri:"https://stage-dbe.dbe.la/graphql"
});
const httpLink_1 = createUploadLink({
  uri: Config.BACKEND_URL_1,
  // uri: "https://stage-dbe.dbe.la/graphql", // Stage Build
  // uri: "https://prod-dbe.dbe.la/graphql", // Prod Build
});

const errorLink = onError(({ response, graphQLErrors, networkError }) => {
  // const navigation = useNavigation();

  if (graphQLErrors) {
    graphQLErrors.forEach(async ({ message, locations, path, extensions }) => {
      if (extensions && extensions.code === "UNAUTHENTICATED") {
        await AsyncStorage.removeItem(ACCESS_TOKEN);
        if (response) response.errors = [new GraphQLError("UNAUTHENTICATED")];
      }
    });
  }
  if (networkError) {
    console.log(`[Network error]: ${networkError}`);
    console.log(response, graphQLErrors, networkError);
  }
});

const authLink = setContext(async (_, { headers, isPublic }) => {
  if (isPublic) {
    return {};
  }
  const localStoreLanguage = await AsyncStorage.getItem("Language");
  const accessToken = await AsyncStorage.getItem(ACCESS_TOKEN);
  const USER_ID = await storageService.getUserId();
  // console.log(USER_ID, accessToken);
  return {
    headers: {
      ...headers,
      "Accept-Language": localStoreLanguage,
      authorization: accessToken ? `Bearer ${accessToken}` : "",
      "Apollo-Require-Preflight": "true",
    },
  };
});

const directionalLink = ApolloLink.split(
  (operation) => {
    return operation.getContext().clientName === "customBE";
  },
  from([authLink, errorLink, httpLink_1]),
  from([authLink, errorLink, httpLink])
);

export const apiClient2 = new ApolloClient({
  link: from([authLink, errorLink, httpLink_1]),
  cache: new InMemoryCache(),
});

export const apiClient = new ApolloClient({
  link: directionalLink,
  cache: new InMemoryCache({
    typePolicies: {
      ActionLocaleStrings: {
        keyFields: false,
        merge: true,
      },
      Track: {
        keyFields: false,
        merge: true,
      },
      TracksConnection: {
        keyFields: false,
        merge: true,
      },
      ActionItemLocaleStrings: {
        keyFields: false,
        merge: true,
      },
      ImpactLocaleStrings: {
        keyFields: false,
        merge: true,
      },
      User: {
        keyFields: false,
        merge: true,
      },
      Form: {
        keyFields: false,
        merge: true,
      },
      GeometryPoint: {
        keyFields: false,
        merge: true,
      },
      Action: {
        keyFields: false,
        merge: true,
      },
      TrackLocaleStrings: {
        keyFields: false,
        merge: true,
      },
      ObjectType: {
        keyFields: false,
        merge: true,
      },
      Query: {
        fields: {
          title: {
            keyArgs: false,
            merge: true,
          },
          richDescription: {
            keyArgs: false,
            merge: true,
          },
          name: {
            keyArgs: false,
            merge: true,
          },
        },
      },
    },
  }),
});
