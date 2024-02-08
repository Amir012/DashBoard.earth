import * as Linking from "expo-linking";
import Branch from "react-native-branch";
import { branchLinkFollowed } from "screens/Auth/component/AnalyticsFunction";
import { storageService } from "services/storage";

// npx uri-scheme open exp://192.168.13.26:19000/--/Root/discover/ActionScreen/dc4dcb63-76ed-4f1b-fad7-2027d7f8b106 --ios
// npx uri-scheme open dashboard-earth://Root/Actions/ActionFirstScreen/PathPreviewScreenTab --ios

export default {
  prefixes: [Linking.createURL("/")],
  async getInitialURL() {
    const user_Id = await storageService.getUserId();
    let url:any=null
    // First, you may want to do the default deep link handling
    // Check if app was opened from a deep link
    if(user_Id){
      url = await Linking.getInitialURL();
      if (url != null) {
        return url;
      }
  
      // Next, you would need to get the initial URL from your third-party integration
      // It depends on the third-party SDK you use
      // For example, to get the initial URL for branch.io:
      const params = await Branch.getFirstReferringParams();
      if (params?.link) {
        // return params.link as string;
        return null;
      }
    }
  },

  // Custom function to subscribe to incoming links
  subscribe(listener: any) {
    // First, you may want to do the default deep link handling
    const onReceiveURL = ({ url }: { url: string }) => listener(url);

    // Listen to incoming links from deep linking
    const eventListener = Linking.addEventListener("url", onReceiveURL);

    // Next, you would need to subscribe to incoming links from your third-party integration
    // For example, to get to subscribe to incoming links from branch.io:
    const unsubscribe = Branch.subscribe(async ({ error, params, uri }) => {
      if (params?.["+clicked_branch_link"]) {
        branchLinkFollowed(params);
      }

      const user_Id = await storageService.getUserId();

      if (!user_Id) {
        return;
      }
      
      if (error) {
        console.error("Error from Branch: " + error);
        return;
      }

      if (params?.["+non_branch_link"]) {
        const nonBranchUrl = params["+non_branch_link"];
        // Route non-Branch URL if appropriate.
        return;
      }

      if (!params?.["+clicked_branch_link"]) {
        // Indicates initialization success and some other conditions.
        // No link was opened.
        return;
      }
      
      // A Branch link was opened
      const url = params.link;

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
      CompostRoot: {
        path: "",
        screens: {
          CompostHome: {
            path: "compost_mvp/CompostHome",
          },
          ActionFirstScreen: {
            path: "compost_mvp/ActionFirstScreen",
          },
        },
      },
      PartnerDetailScreen: {
        path: "partners/partner_profile/:orgId",
      },
      ExploreActionScreen: {
        path: "actions/action_detail/:id/track/:trackId",
      },
      ExplorePathScreen: {
        path: "actions/path/:trackId",
      },
      BetaWelcomeScreen: {
        
        path: "compost_mvp/BetaWelcomeScreen",
      },
    },
  },
};
