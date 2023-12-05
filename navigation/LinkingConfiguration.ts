import * as Linking from "expo-linking";
import Branch from 'react-native-branch';

// npx uri-scheme open exp://192.168.13.26:19000/--/Root/discover/ActionScreen/dc4dcb63-76ed-4f1b-fad7-2027d7f8b106 --ios
// npx uri-scheme open dashboard-earth://Root/Actions/ActionFirstScreen/PathPreviewScreenTab --ios

export default {
  prefixes: [Linking.createURL("/")],
  async getInitialURL() {
    // First, you may want to do the default deep link handling
    // Check if app was opened from a deep link
    const url = await Linking.getInitialURL();

    if (url != null) {
      return url;
    }

    // Next, you would need to get the initial URL from your third-party integration
    // It depends on the third-party SDK you use
    // For example, to get the initial URL for branch.io:
    const params = Branch.getFirstReferringParams();

    return params?.link;
  },

  // Custom function to subscribe to incoming links
  subscribe(listener: any) {
    // First, you may want to do the default deep link handling
    const onReceiveURL = ({ url }: { url: string }) => listener(url);

    // Listen to incoming links from deep linking
    const eventListener = Linking.addEventListener('url', onReceiveURL);

    // Next, you would need to subscribe to incoming links from your third-party integration
    // For example, to get to subscribe to incoming links from branch.io:
    const unsubscribe = Branch.subscribe(({ error, params, uri }) => {
      if (error) {
        console.error('Error from Branch: ' + error);
        return;
      }

      if (params?.['+non_branch_link']) {
        const nonBranchUrl = params['+non_branch_link'];
        // Route non-Branch URL if appropriate.
        return;
      }

      if (!params?.['+clicked_branch_link']) {
        // Indicates initialization success and some other conditions.
        // No link was opened.
        return;
      }

      // A Branch link was opened
      const url = params.link;

      console.log(`Linked to ${url} from Branch ${params?.["~referring_link"]}`)

      listener(url);
    });

    return () => {
      // Clean up the event listeners
      eventListener.remove();
      unsubscribe();
    };
  },
  config: {
    screens: {
      CompostRoot:{
        path: "compost_mvp",
        screens: {
          CompostHome: {
            path: "CompostHome",
          },
          ActionFirstScreen: {
            path: "ActionFirstScreen",
          },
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