import * as Linking from "expo-linking";

// npx uri-scheme open exp://192.168.13.26:19000/--/Root/discover/ActionScreen/dc4dcb63-76ed-4f1b-fad7-2027d7f8b106 --ios
// npx uri-scheme open dashboard-earth://Root/Actions/ActionFirstScreen/PathPreviewScreenTab --ios

export default {
  prefixes: [Linking.createURL("/")],
  config: {
    screens: {
      CompostRoot:{
        path: "compost_mvp",
        screens: {
          CompostHome: {
            path: "CompostHome",
          }
        },
      },
      BetaWelcomeScreen: {
        path: "compost_mvp/BetaWelcomeScreen",
      },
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
                path: "actions/action_detail/:id/track/:trackId",
              },
              HomeActionScreen: {
                path: "home/action_detail/:id/track/:trackId",
              },
              PathPreviewScreenTab: {
                path: "actions/path/:trackId",
              },
            },
          },
          Partners: {
            path: "partners",
            screens: {
              IndividualPartner: {
                path: "partner_profile/:orgId",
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