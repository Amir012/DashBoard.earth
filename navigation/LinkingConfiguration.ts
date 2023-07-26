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
            path: "",
            screens: {
              ActionFirstScreen: {
                path: "ActionFirstScreen",
              },
              ActionScreen: {
                path: "Actions/action/:id/track/:trackId",
              },
              HomeActionScreen: {
                path: "Home/action/:id/track/:trackId",
              },
              PathPreviewScreenTab: {
                path: "Path/PathPreview/track/:trackId/from/:from",
              },
            },
          },
          Partners: {
            path: "Partners",
            screens: {
              IndividualPartner: {
                path: "PartnerProfile/:orgId/from/:from",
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