// Import your storageService and analyticsService
// Update with the actual path

import { analyticsService } from "services/analytics";
import { storageService } from "services/storage";

const setFirebaseVersionAndUserProfile = async (loggedInUserId: string, secondExperiment: string) => {
  alert(loggedInUserId + '' + secondExperiment);
  const currentFirebaseVersion = await storageService.getFirebaseVersion();

  if (!currentFirebaseVersion) {
    await storageService.setFirebaseVersion(secondExperiment);
    analyticsService.setCioUserProfile(loggedInUserId, {
      firebase_variable: secondExperiment || '',
      email: loggedInUserId,
    });
    analyticsService.setMixpanelUserProfile({
        firebase_variable: secondExperiment || "",
        email: loggedInUserId,
      });
  }
};

export default setFirebaseVersionAndUserProfile;
