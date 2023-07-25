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
            screens: {
              ActionScreen: {
                path: "ActionScreen/:id",
              },
            },
          },
          Actions: {
            path: "Root/Actions",
            screens: {
              ActionFirstScreen: {
                path: "ActionFirstScreen",
                screens: {
                  ActionScreen: {
                    path: "ActionScreen/:id",
                  },
                },
              },
              ActionScreen: {
                path: "ActionScreen/:id",
              },
              PathPreviewScreen: {
                path: "PathPreviewScreen/:id",
              },
            },
          },
          PARTNERS: {
            path: "Root/PARTNERS",
            screens: {
              IndividualPartner: {
                path: "IndividualPartner/:id",
              },
            },
          },
          Me: {
            path: "Root/Me",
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
