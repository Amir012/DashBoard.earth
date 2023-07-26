import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Linking from "expo-linking";

// npx uri-scheme open exp://192.168.13.26:19000/--/Root/discover/ActionScreen/dc4dcb63-76ed-4f1b-fad7-2027d7f8b106 --ios
// npx uri-scheme open dashboard-earth://Root/Actions/ActionFirstScreen/PathPreviewScreenTab --ios

export default {
  prefixes: [Linking.createURL("/")],
  config: {
    screens: {
      Root: {
        path: "",
        screens: {
          Home: {
            path: "Root/",
          },
          Actions: {
            path: "Actions",
            screens: {
              ActionFirstScreen: {
                path: "ActionFirstScreen",
              },
              ActionScreen: {
                path: "actionId/:id/trackId/:trackId/from/:from",
              },
              PathPreviewScreenTab: {
                path: "PathPreviewScreen/:trackId/from/:from",
              },
            },
          },
          Partners: {
            path: "Partners",
            screens: {
              IndividualPartner: {
                path: "IndividualPartner/:orgId/from/:from",
              },
            },
          },
          Me: {
            path: "Me",
            screens: {
              YouSavedScreen: {
                path: "YouSavedScreen",
              },
              PathDiscoverScreen: {
                path: "PathDiscoverScreen",
              },
              MorePathTab: {
                path: "MorePathTab",
              },
              YourActionScreen: {
                path: "YourActionScreen",
              },
            },
          },
        },
      },
    },
  },
};