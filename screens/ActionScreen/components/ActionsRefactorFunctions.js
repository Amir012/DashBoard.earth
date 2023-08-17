import { ACTION_DETAILS } from "modules/Actions";
import { SAVED_USER_ACTION } from "modules/Auth";
import { GET_PROGRAM_OBJECT_CARE_ACTIONS } from "modules/Program";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import Constants from "expo-constants";
import { Platform, Share } from "react-native";
import global from "services/global";
import { LanguageTranslation } from "utils/LanguageData";
import { AppsFlyer } from "constants/AppsFlyer";

export const getMultiStepAction = (data) => {
  if (data && data?.action?.actionItems?.totalCount) {
    if (
      data?.action?.actionItems?.nodes.filter((node) => !!node?.itemOrder)
        .length
    ) {
      return true;
    } else if (
      data?.action?.actionItems?.totalCount === 1 &&
      data?.action?.actionItems?.nodes[0]?.itemType?.name === "Video"
    ) {
      return false;
    }
    return data?.action?.actionItems?.totalCount === 1;
  }
  return false;
};

export const IsCompletedAllRequiredSteps = (data) => {
  const totalRequired = data?.userAction?.userActionItems?.nodes.filter(
    (step) => step?.actionItem?.isRequired
  ).length;
  const stepCompleted = data?.userAction?.userActionItems?.nodes.filter(
    (step) => step?.actionItem?.isRequired && step?.complete
  ).length;
  if (data && data?.action?.actionItems?.totalCount) {
    if (
      data?.action?.actionItems?.nodes.filter((node) => !!node?.itemOrder)
        .length
    ) {
      if (totalRequired === stepCompleted) {
        return false;
      }
      return true;
    } else if (
      data?.action?.actionItems?.totalCount === 1 &&
      data?.action?.actionItems?.nodes[0]?.itemType?.name === "Video"
    ) {
      return false;
    }
    if (totalRequired === stepCompleted) {
      return false;
    }
    return data?.action?.actionItems?.totalCount === 1;
  }
  return false;
};

export const HandlePressSave = async (
  userActionSaveId,
  deleteSave,
  save,
  data,
  loggedInUserId,
  actionId,
  trackId
) => {
  const { Segment } = useSegment();
  if (userActionSaveId !== null) {
    await deleteSave({
      refetchQueries: [
        ACTION_DETAILS,
        SAVED_USER_ACTION,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
      ],
    });
    analytics.getPeople().increment({
      $bookmarks: -1,
    });
  } else {
    analytics.getPeople().setOnce({
      $bookmarks: 0,
    });
    analytics.getPeople().increment({
      $bookmarks: 1,
    });

    await save({
      variables: { userId: loggedInUserId, actionId, trackId },
      refetchQueries: [
        ACTION_DETAILS,
        SAVED_USER_ACTION,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
      ],
    });
  }
};

export const HandlePressShare = async (
  data,
  trackObject,
  id,
  trackId,
  loggedInUserId,
  language
) => {
  const { Segment } = useSegment();
  analytics.track("share_action_detail_clicked", {
    action_name: data?.action?.name,
    action_title: data?.action?.localeStrings?.title,
    action_owner: data?.action?.owner?.displayName,
    track_name: data?.track?.name,
    track_owner: data?.track?.owner?.displayName,
    object_track_name: trackObject?.object?.track?.name || "",
  });
  Segment?.cio?.track(loggedInUserId, {
    name: "share_action_detail_clicked",
    data: {
      action_name: data?.action?.name,
      action_title: data?.action?.localeStrings?.title,
      action_owner: data?.action?.owner?.displayName,
      track_name: data?.track?.name,
      track_owner: data?.track?.owner?.displayName,
      object_track_name: trackObject?.object?.track?.name || "",
    },
  });
  let stackName = global.previous_screen === 'home_tab' ? 'home' : 'actions';
  let deeplink = `dashboard-earth://${stackName}/action_detail/${id}/track/${trackId}`
  const Response = await fetch(`https://api2.branch.io/v1/url`, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify({
      branch_key:
        Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ??
        Constants?.manifest?.extra?.branchApiKey,
      data: {
        admin_title: data?.action?.name + "-" + loggedInUserId,
        feature: "action_detail",
        channel: "in-app",
        campaign: data?.action?.localeStrings?.title,
        referringUserID: loggedInUserId,
        image_url: data?.action?.photo?.url,
        $og_image_url: data?.action?.photo?.url,
        $og_title: data?.action?.localeStrings?.title,
        $og_actionId: data?.action?.id,
        link: deeplink,
        custom_integer: id,
        random: id,
        custom_object: { random: id, actionId: id },
      },
    }),
  });
  const { url } = await Response.json();
  if (Platform.OS === "android") {
    return Share.share({
      subject: data?.action?.localeStrings?.title,
      message:
        LanguageTranslation("SHARE_PROMPTED_TEXT_ACTION_DETAIL", language) +
        "\n" +
        url,
    });
  } else {
    return Share.share({
      subject: data?.action?.localeStrings?.title,
      message:
        LanguageTranslation("SHARE_PROMPTED_TEXT_ACTION_DETAIL", language) ||
        url,
      url: url,
    });
  }
};

export const HandlePressShareStatusesModal = async (
  data,
  id,
  trackId,
  loggedInUserId,
  language
) => {
  let stackName = global.previous_screen === 'home_tab' ? 'home' : 'actions';
  let deeplink = `dashboard-earth://${stackName}/action_detail/${id}/track/${trackId}`
  const Response = await fetch(`https://api2.branch.io/v1/url`, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify({
      branch_key:
        Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ??
        Constants?.manifest?.extra?.branchApiKey,
      data: {
        admin_title: data?.action?.name + "-" + loggedInUserId,
        feature: "completed_action",
        channel: "in-app",
        campaign: data?.action?.localeStrings?.title,
        referringUserID: loggedInUserId,
        image_url: data?.action?.photo?.url,
        $og_title: data?.action?.localeStrings?.title,
        $og_description: data?.action?.localeStrings?.description,
        $og_image_url: data?.action?.photo?.url,
        $og_actionId: data?.action?.id,
        link: deeplink,
        custom_integer: id,
        random: id,
        custom_object: { random: id, actionId: id },
      },
    }),
  });
  const { url } = await Response.json();
  if (Platform.OS === "android") {
    return Share.share({
      subject: data?.action?.localeStrings?.title,
      message:
        LanguageTranslation("SHARE_PROMPTED_TEXT_ACTION_COMPLETED", language) +
        "\n" +
        url,
    });
  } else {
    return Share.share({
      subject: data?.action?.localeStrings?.title,
      message:
        LanguageTranslation("SHARE_PROMPTED_TEXT_ACTION_COMPLETED", language) ||
        +url,
      url: url,
    });
  }
};

export const UserActionItemId = (data) => {
  let result;
  data?.action?.actionItems?.nodes.map((notification) => {
    if (notification?.itemType?.name === "notification request") {
      result = data?.userAction?.userActionItems?.nodes.find((item, i) => {
        if (item.actionItemId == notification.id) {
          return item;
        }
      });
    }
  });
  return result?.id;
};

export const HandlePressStep = async (
  completeStepData,
  getLocationForBounds,
  navigation,
  step,
  userActionList,
  data,
  id,
  ownerId,
  impactData,
  trackId,
  photoUploadParam,
  questionsData,
  questionsLoading,
  completors,
  userActionId,
  callFunction,
  completeMutation,
  trackName,
  loggedInUserId
) => {
  const SelectedUserActionItem = userActionList.find(
    (item) => item?.actionItem?.id === step.id
  );
  const tagLink =
    data?.action?.owner?.organizationProfileByOrganizationId?.name ?? undefined;
  const url = data?.action?.url;
  actionItemAnalyticsOpened(
    "action_item_opened",
    loggedInUserId,
    data?.track,
    data?.action,
    step
  );
  let stackName = global.previous_screen === 'home_tab' ? 'home' : 'actions';
  let deeplink = `dashboard-earth://${stackName}/action_detail/${id}/track/${trackId}`
  let imageURlIS =
    step?.badgeImage?.url ??
    data?.action?.shareImage?.url ??
    "https://images.squarespace-cdn.com/content/v1/625e14c7b6ec2f6407ae876e/8903d766-b280-4749-84a7-80f03b5085c0/DBE+Seafoam+Logo.png?format=1500w";
  if (step?.itemType?.slug === "pledge") {
    const Response = await fetch(`https://api2.branch.io/v1/url`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        branch_key:
          Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ??
          Constants?.manifest?.extra?.branchApiKey,
        data: {
          $og_title: data?.action?.localeStrings?.title,
          $og_description: data?.action?.localeStrings?.description,
          $og_image_url: imageURlIS,
          $og_actionId: data?.action?.id,
          link: deeplink,
          custom_integer: id,
          random: id,
          custom_object: { random: id, actionId: id },
        },
      }),
    });
    const { url } = await Response.json();
    navigation.navigate("PledgeScreen", {
      stepData: step,
      data,
      imageURlIS,
      userActionId,
      trackId: trackId,
      url: url,
      trackName,
    });
  } else if (step?.itemType?.slug === "more-info") {
    navigation.navigate("MoreInfoActionDetail", {
      stepData: step,
      data: data,
      id: SelectedUserActionItem?.id,
      actionId: id,
      link: tagLink,
      urlLink: url,
    });
  } else if (
    ["create-a-tree", "object-creation"].includes(step?.itemType?.slug)
  ) {
    if (step?.itemType?.slug === "create-a-tree") {
      navigation.navigate("GardenRegisterScreen", {
        stepData: step,
        id: SelectedUserActionItem?.id,
        actionId: id,
        link: tagLink,
        urlLink: url,
        trackId,
      });
    } else {
      const paramValues = {
        stepData: step,
        id: SelectedUserActionItem?.id,
        actionId: id,
        trackId,
        userActionList,
      };
      photoUploadParam(paramValues);
      navigation.navigate("GardenRegisterScreen", { stepData: step });
    }
  } else if (step?.itemType?.slug === "impact-input-numeric") {
    navigation.navigate("CompostLogScreen", {
      stepData: step,
      data,
      ownerId,
      userActionId,
      impact: impactData,
      navigateToYou: true,
      trackId: trackId,
    });
  } else {
    if (
      step?.itemType?.name === "Verification Photo Upload" ||
      step?.itemType?.name === "Photo Upload" ||
      step?.itemType?.slug === "verification-photo-upload-home" ||
      step?.itemType?.slug === "verification-photo-upload-event" ||
      step?.itemType?.slug === "verification-photo-location"
    ) {
      callSegmentForPhoto(
        "action item - photo upload started",
        data,
        loggedInUserId
      );
      let paramValues = {
        stepData: step,
        id: SelectedUserActionItem?.id,
        actionId: id,
        userActionId,
        urlLink: url,
        title: data?.action?.localeStrings?.title,
        userActionList,
      };
      photoUploadParam(paramValues);
      if (
        step?.itemType?.slug === "verification-photo-upload-home" ||
        step?.itemType?.slug === "verification-photo-upload-event" ||
        step?.itemType?.slug === "verification-photo-location"
      ) {
        if (
          step?.itemType?.slug === "verification-photo-upload-home" &&
          getLocationForBounds === null
        ) {
          navigation.navigate("UpdateUserLocation", { paramValues });
        } else {
          navigation.navigate("DetailPhotoUpload", {
            paramValues,
            userLocationSetup: true,
          });
        }
      } else {
        navigation.navigate("DetailPhotoUpload", { paramValues });
      }
    } else if (step?.itemType?.name === "Form") {
      if (
        !questionsLoading &&
        questionsData?.action?.forms?.nodes[0]?.questions?.nodes?.length > 0
      ) {
        navigation.navigate("FormActionScreen", {
          title: data?.action?.localeStrings?.title,
          description: data?.action?.localeStrings?.description,
          Image: data?.action?.photo?.url,
          completors,
          stepData: step,
          userActionId,
          userActionItemId: SelectedUserActionItem?.id,
          formId: questionsData?.action?.forms?.nodes[0]?.id,
          label: data?.action?.localeStrings?.callToAction,
          completorsTotalCount: data?.action?.userActions?.totalCount || 0,
          ownerId: questionsData?.action?.ownerId,
          questionsList:
            questionsData?.action?.forms?.nodes[0]?.questions?.nodes,
        });
      }
    } else if (step?.itemType?.slug === "calendar-multi-step") {
      callFunction(step);
    } else {
      completeMutation(step);
      navigation.navigate("WebView", {
        uri: step.url,
      });
    }
  }
};

export const actionItemAnalytics = (
  eventName,
  loggedInUserId,
  track,
  action,
  step
) => {
  const { Segment } = useSegment();
  let object1, object2, object3;
  if (action?.selectedSpecies?.length > 0) {
    object1 = action?.selectedSpecies[0]?.name;
    object2 = action?.selectedSpecies[1]?.name;
    object3 = action?.selectedSpecies[2]?.name;
  }
  analytics.track(eventName, {
    action_name: action?.name,
    action_title: action?.localeStrings?.title,
    action_item_type: step?.itemType?.name,
    action_item_title: step?.name,
    track_name: track?.name,
    track_owner: track?.owner?.displayName,
    action_object_type: action?.objectType?.name || "",
    object_attribute_1: object1 || "",
    object_attribute_2: object2 || "",
    object_attribute_3: object3 || "",
  });
  Segment?.cio?.track(loggedInUserId, {
    name: eventName,
    data: {
      action_name: action?.name,
      action_title: action?.localeStrings?.title,
      action_item_type: step?.itemType?.name,
      action_item_title: step?.name,
      track_name: track?.name,
      track_owner: track?.owner?.displayName,
      action_object_type: action?.objectType?.name || "",
      object_attribute_1: object1 || "",
      object_attribute_2: object2 || "",
      object_attribute_3: object3 || "",
    },
  });
};

export const actionItemAnalyticsOpened = (
  eventName,
  loggedInUserId,
  track,
  action,
  step
) => {
  const { Segment } = useSegment();
  analytics.track(eventName, {
    action_name: action?.name,
    action_title: action?.localeStrings?.title,
    action_item_type: step?.itemType?.name,
    action_item_title: step?.name,
    track_name: track?.name,
    track_owner: track?.owner?.displayName,
    action_object_type: action?.objectType?.name || "",
    action_tags:action?.tags,
    action_item_url:action?.actionItems?.nodes[0]?.url||"",
  });
  Segment?.cio?.track(loggedInUserId, {
    name: eventName,
    data: {
      action_name: action?.name,
      action_title: action?.localeStrings?.title,
      action_item_type: step?.itemType?.name,
      action_item_title: step?.name,
      track_name: track?.name,
      track_owner: track?.owner?.displayName,
      action_object_type: action?.objectType?.name || "",
      action_tags:action?.tags,
      action_item_url:action?.actionItems?.nodes[0]?.url||"",
    },
  });
};

export const callSegmentForPhoto = (actionName, data, loggedInUserId) => {
  const { Segment } = useSegment();
  analytics.track(actionName, { title: data?.action?.localeStrings?.title });
  Segment?.cio?.track(loggedInUserId, {
    name: actionName,
    data: {
      title: data?.action?.localeStrings?.title,
    },
  });
};

export const NavigationHandler = async (
  completeStepData,
  userAction,
  navigation,
  data,
  impactData,
  trackId,
  fromYouTab
) => {
  const navigateToYou = completeStepData?.find(
    (step) => step?.itemType?.slug === "action-congratulation-impact"
  );
  if (
    impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes.length >
      0 &&
    navigateToYou
  ) {
    navigation.replace("NiceJob", {
      impact: impactData,
      navigateToYou,
      trackId: trackId,
    });
  } else if (data?.action?.localeStrings?.completionRichText !== null) {
    navigation.replace("GreatJobOverlay", {
      actionData: data?.action,
      trackId: trackId,
    });
  } else if (
    data?.action?.actionItems?.nodes[0]?.itemType?.slug ===
    "impact-input-numeric"
  ) {
    navigation.replace("NiceJob", {
      userAction,
      impact: impactData,
      navigateToYou,
      trackId: trackId,
    });
  } else {
    navigation.replace("DefaultCongratsScreen", {
      trackId: trackId,
    });
  }
};

export const AnalyticsOnCompletionOfAction = (
  data,
  userActionIdIs,
  trackObject,
  loggedInUserId,
  ParamsList,
  setBranchParams
) => {
  const { Segment } = useSegment();
  const eventName = "action_completion";
  const eventValues = { af_action_name: data?.action?.name };
  AppsFlyer(eventName, eventValues);
  analytics.track("navigation - completed actions");
  let imapcts;
  if (data?.action?.actionImpacts?.nodes?.length > 0) {
    imapcts = data?.action?.actionImpacts?.nodes?.find((item) =>
      item?.impact?.dataTags?.find((value) => value === "mixpanel-impact")
    );
  }
  let previousDeepLink =
    ParamsList?.actionId || ParamsList?.trackId ? true : false;
  analytics.track("action_completed", {
    action_name: data?.action?.name,
    action_title: data?.action?.localeStrings?.title,
    action_tags: data?.action?.tags,
    action_owner: data?.action?.owner?.displayName,
    track_name: data?.track?.name,
    track_owner: data?.track?.owner?.displayName,
    object_track_name: trackObject?.object?.track?.name || "",
    recurring: data?.action?.isRecurring,
    user_action_id: userActionIdIs,
    num_times_action_completed: data?.action?.userActions?.totalCount,
    impact_name: imapcts?.impact?.name || "",
    impact_type: imapcts?.impact?.impactObjectType?.name || "",
    impact_unit: imapcts?.impact?.impactUnit?.name || "",
    impact_unit_value: imapcts?.impact?.unitValue || "",
    impact_description: imapcts?.impact?.description || "",
    track_action_data_tags:
      data?.action?.trackActions?.nodes?.length > 0
        ? data?.action?.trackActions?.nodes[0]?.dataTags
        : [],
    track_action_order:
      data?.action?.trackActions?.nodes?.length > 0
        ? data?.action?.trackActions?.nodes[0]?.trackOrder
        : "",
    track_action_featured_order:
      data?.action?.trackActions?.nodes?.length > 0
        ? data?.action?.trackActions?.nodes[0]?.featuredOrder
        : "",
    previous_screen: previousDeepLink
      ? "deep_link"
      : global.previous_screen || "home_tab",
  });
  Segment?.cio?.track(loggedInUserId, {
    name: "action_completed",
    data: {
      action_name: data?.action?.name,
      action_title: data?.action?.localeStrings?.title,
      action_tags: data?.action?.tags,
      action_owner: data?.action?.owner?.displayName,
      track_name: data?.track?.name,
      track_owner: data?.track?.owner?.displayName,
      object_track_name: trackObject?.object?.track?.name || "",
      recurring: data?.action?.isRecurring,
      user_action_id: userActionIdIs,
      num_times_action_completed: data?.action?.userActions?.totalCount,
      impact_name: imapcts?.impact?.name || "",
      impact_type: imapcts?.impact?.impactObjectType?.name || "",
      impact_unit: imapcts?.impact?.impactUnit?.name || "",
      impact_unit_value: imapcts?.impact?.unitValue || "",
      impact_description: imapcts?.impact?.description || "",
      track_action_data_tags:
        data?.action?.trackActions?.nodes?.length > 0
          ? data?.action?.trackActions?.nodes[0]?.dataTags
          : [],
      track_action_order:
        data?.action?.trackActions?.nodes?.length > 0
          ? data?.action?.trackActions?.nodes[0]?.trackOrder
          : "",
      track_action_featured_order:
        data?.action?.trackActions?.nodes?.length > 0
          ? data?.action?.trackActions?.nodes[0]?.featuredOrder
          : "",
      previous_screen: previousDeepLink
        ? "deep_link"
        : global.previous_screen || "home_tab",
    },
  });
  let dataIs = {
    action_name: data?.action?.name,
  };
  callBranchWithoutVariable("action_completed", dataIs);
  setBranchParams(null);
  analytics.getPeople().setOnce({
    $completed_actions: 0,
  });
  analytics.getPeople().increment({
    $completed_actions: 1,
  });
};

export const AnalyticsOnstartedOfAction = (
  data,
  userActionIdIs,
  trackObject,
  loggedInUserId,
  ParamsList
) => {
  const { Segment } = useSegment();
  let imapcts;
  if (data?.action?.actionImpacts?.nodes?.length > 0) {
    imapcts = data?.action?.actionImpacts?.nodes?.find((item) =>
      item?.impact?.dataTags?.find((value) => value === "mixpanel-impact")
    );
  }
  let previousDeepLink =
    ParamsList?.actionId || ParamsList?.trackId ? true : false;
  analytics.track("action_started", {
    action_name: data?.action?.name,
    action_title: data?.action?.localeStrings?.title,
    action_tags: data?.action?.tags,
    action_owner: data?.action?.owner?.displayName,
    track_name: data?.track?.name,
    track_owner: data?.track?.owner?.displayName,
    object_track_name: trackObject?.object?.track?.name || "",
    recurring: data?.action?.isRecurring,
    user_action_id: userActionIdIs,
    num_times_action_completed: data?.action?.userActions?.totalCount,
    impact_name: imapcts?.impact?.name || "",
    impact_type: imapcts?.impact?.impactObjectType?.name || "",
    impact_unit: imapcts?.impact?.impactUnit?.name || "",
    impact_unit_value: imapcts?.impact?.unitValue || "",
    impact_description: imapcts?.impact?.description || "",
    track_action_data_tags:
      data?.action?.trackActions?.nodes?.length > 0
        ? data?.action?.trackActions?.nodes[0]?.dataTags
        : [],
    track_action_order:
      data?.action?.trackActions?.nodes?.length > 0
        ? data?.action?.trackActions?.nodes[0]?.trackOrder
        : "",
    track_action_featured_order:
      data?.action?.trackActions?.nodes?.length > 0
        ? data?.action?.trackActions?.nodes[0]?.featuredOrder
        : "",
    previous_screen: previousDeepLink
      ? "deep_link"
      : global.previous_screen || "home_tab",
  });
  Segment?.cio?.track(loggedInUserId, {
    name: "action_started",
    data: {
      action_name: data?.action?.name,
      action_title: data?.action?.localeStrings?.title,
      action_tags: data?.action?.tags,
      action_owner: data?.action?.owner?.displayName,
      track_name: data?.track?.name,
      track_owner: data?.track?.owner?.displayName,
      object_track_name: trackObject?.object?.track?.name || "",
      recurring: data?.action?.isRecurring,
      user_action_id: userActionIdIs,
      num_times_action_completed: data?.action?.userActions?.totalCount,
      impact_name: imapcts?.impact?.name || "",
      impact_type: imapcts?.impact?.impactObjectType?.name || "",
      impact_unit: imapcts?.impact?.impactUnit?.name || "",
      impact_unit_value: imapcts?.impact?.unitValue || "",
      impact_description: imapcts?.impact?.description || "",
      track_action_data_tags:
        data?.action?.trackActions?.nodes?.length > 0
          ? data?.action?.trackActions?.nodes[0]?.dataTags
          : [],
      track_action_order:
        data?.action?.trackActions?.nodes?.length > 0
          ? data?.action?.trackActions?.nodes[0]?.trackOrder
          : "",
      track_action_featured_order:
        data?.action?.trackActions?.nodes?.length > 0
          ? data?.action?.trackActions?.nodes[0]?.featuredOrder
          : "",
      previous_screen: previousDeepLink
        ? "deep_link"
        : global.previous_screen || "home_tab",
    },
  });
  analytics.getPeople().setOnce({
    $completed_actions: 0,
  });
  analytics.getPeople().increment({
    $completed_actions: 1,
  });
};

export const AnalyticsForPopUpModal = (
  data,
  trackObject,
  eventName,
  loggedInUserId
) => {
  const { Segment } = useSegment();
  analytics.track(eventName, {
    action_name: data?.action?.name,
    action_title: data?.action?.localeStrings?.title,
    action_owner: data?.action?.owner?.displayName,
    track_name: data?.track?.name,
    track_owner: data?.track?.owner?.displayName,
    object_track_name: trackObject?.object?.track?.name || "",
  });
  Segment?.cio?.track(loggedInUserId, {
    name: eventName,
    data: {
      action_name: data?.action?.name,
      action_title: data?.action?.localeStrings?.title,
      action_owner: data?.action?.owner?.displayName,
      track_name: data?.track?.name,
      track_owner: data?.track?.owner?.displayName,
      object_track_name: trackObject?.object?.track?.name || "",
    },
  });
};

export const callBranchWithoutVariable = async (stringName, dataIs) => {
  let platform = Platform.OS === "ios" ? "Android" : "Android";
  let data = {
    method: "POST",
    body: JSON.stringify({
      branch_key: "key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH",
      name: stringName,
      user_data: {
        os: platform,
        environment: "FULL_APP",
        android_id: "a12300000000",
      },
      custom_data: dataIs,
    }),
  };
  await fetch("https://api2.branch.io/v2/event/custom", data);
};
