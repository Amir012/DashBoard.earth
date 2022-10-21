import { ACTION_DETAILS } from 'modules/Actions';
import { CURRENT_USER_DATA_AND_TREES, SAVED_USER_ACTION } from 'modules/Auth';
import { GET_PROGRAM_OBJECT_CARE_ACTIONS } from 'modules/Program';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import Constants from 'expo-constants';
import { Share } from 'react-native';
export const getMultiStepAction = (data) => {
  if (data && data?.action?.actionItems?.totalCount) {
    if (
      data?.action?.actionItems?.nodes.filter((node) => !!node?.itemOrder)
        .length
    ) {
      return true;
    } else if (
      data?.action?.actionItems?.totalCount === 1 &&
      data?.action?.actionItems?.nodes[0]?.itemType?.name === 'Video'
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
      data?.action?.actionItems?.nodes[0]?.itemType?.name === 'Video'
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
  data
) => {
  const { Segment } = useSegment();
  if (userActionSaveId !== null) {
    await deleteSave({
      refetchQueries: [
        ACTION_DETAILS,
        SAVED_USER_ACTION,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
        CURRENT_USER_DATA_AND_TREES,
      ],
    });
    analytics.people_increment({
      $bookmarks: -1,
    });
  } else {
    analytics.track('action card - bookmark', {
      type: data?.action?.localeStrings?.completedActionText || 'OK',
      title: data?.action?.localeStrings?.title,
      id: data?.action?.id,
      'est. completion time (min)': data?.action?.timeRequired?.minutes,
      '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    });
    Segment.trackWithProperties('action card - bookmark', {
      type: data?.action?.localeStrings?.completedActionText || 'OK',
      title: data?.action?.localeStrings?.title,
      id: data?.action?.id,
      'est. completion time (min)': data?.action?.timeRequired?.minutes,
      '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    });
    analytics.people_set_once({
      $bookmarks: 0,
    });
    analytics.people_increment({
      $bookmarks: 1,
    });
    await save({
      refetchQueries: [
        ACTION_DETAILS,
        SAVED_USER_ACTION,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
        CURRENT_USER_DATA_AND_TREES,
      ],
    });
  }
};

export const HandlePressShare = async (data, id, trackId) => {
  const { Segment } = useSegment();
  analytics.track('action card - share', {
    id: data?.action?.id,
    trackId: trackId,
    title: data?.action?.localeStrings?.title,
    type: data?.action?.localeStrings?.callToAction,
    '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    'est. completion time (min)': data?.action?.timeRequired,
  });
  Segment.trackWithProperties('action card - share', {
    id: data?.action?.id,
    trackId: trackId,
    title: data?.action?.localeStrings?.title,
    type: data?.action?.localeStrings?.callToAction,
    '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    'est. completion time (min)': data?.action?.timeRequired,
  });
  const Response = await fetch(`https://api2.branch.io/v1/url`, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    method: 'POST',
    body: JSON.stringify({
      branch_key: Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey,
      data: {
        $og_title: data?.action?.localeStrings?.title,
        $og_description: data?.action?.localeStrings?.description,
        $og_image_url: data?.action?.imageUrl,
        $og_actionId: data?.action?.id,
        actionId: id,
        custom_integer: id,
        random: id,
        trackId: trackId,
        custom_object: { random: id, actionId: id },
      },
    }),
  });
  const { url } = await Response.json();
  return Share.share({
    subject: data?.action?.localeStrings?.title,
    message: url,
    url,
  });
};

export const UserActionItemId = (data) => {
  let result;
  data?.action?.actionItems?.nodes.map((notification) => {
    if (notification?.itemType?.name === 'notification request') {
      result = data?.userAction?.userActionItems?.nodes.find((item, i) => {
        if (item.actionItemId == notification.id) {
          return item;
        }
      });
    }
  });
  return result?.id;
};

export const HandlePressStep = (
  navigation,
  step,
  steps,
) => {
    navigation.navigate('LeaderActionScreen', {allSteps: steps, stepData: step });
};

export const callSegmentForPhoto = (actionName, data) => {
  const { Segment } = useSegment();
  analytics.track(actionName, { title: data?.action?.localeStrings?.title });
  Segment.trackWithProperties(actionName, {
    title: data?.action?.localeStrings?.title,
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
    (step) => step?.itemType?.slug === 'action-congratulation-impact'
  );
  if (
    impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes.length >
      0 &&
    navigateToYou
  ) {
    navigation.replace('NiceJob', {
      impact: impactData,
      navigateToYou,
      trackId: trackId,
    });
  } else if (data?.action?.localeStrings?.completionRichText !== null) {
    navigation.replace('GreatJobOverlay', {
      actionData: data?.action,
      trackId: trackId,
    });
  } else if (
    data?.action?.actionItems?.nodes[0]?.itemType?.slug ===
    'impact-input-numeric'
  ) {
    navigation.replace('NiceJob', {
      userAction,
      impact: impactData,
      navigateToYou,
      trackId: trackId,
    });
  } else {
    if (fromYouTab) {
      navigation.pop();
    } else {
      navigation.replace('DefaultCongratsScreen', {
        trackId: trackId,
      });
    }
  }
};

export const AnalyticsOnCompletionOfAction = (
  trackNameList,
  trackName,
  data,
  completedUserActions,
  previousScreen
) => {
  const { Segment } = useSegment();
  analytics.track('navigation - completed actions');
  analytics.track('action card - completed', {
    type: data?.action?.callToAction,
    title: data?.action?.title,
    action_tags: data?.action?.tags,
    id: data?.action?.id,
    action_program_name: trackNameList || null,
    '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    '# action completed':
      completedUserActions?.userActions?.totalCount ?? undefined,
    previous_screen: previousScreen,
  });
  Segment.trackWithProperties('action card - completed', {
    type: data?.action?.callToAction,
    title: data?.action?.title,
    action_tags: data?.action?.tags,
    id: data?.action?.id,
    action_program_name: trackNameList || null,
    '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    '# action completed':
      completedUserActions?.userActions?.totalCount ?? undefined,
    previous_screen: previousScreen,
  });
  analytics.people_set_once({
    $completed_actions: 0,
  });
  analytics.people_increment({
    $completed_actions: 1,
  });
};

export const AnalyticsOnstartedOfAction = (
  trackNameList,
  trackName,
  data,
  completedUserActions,
  previousScreen
) => {
  const { Segment } = useSegment();
  analytics.track('action card - started', {
    type: data?.action?.callToAction,
    title: data?.action?.title,
    action_tags: data?.action?.tags,
    id: data?.action?.id,
    action_program_name: trackNameList || null,
    '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    '# action completed':
      completedUserActions?.userActions?.totalCount ?? undefined,
    previous_screen: previousScreen,
  });
  Segment.trackWithProperties('action card - started', {
    type: data?.action?.callToAction,
    title: data?.action?.title,
    action_tags: data?.action?.tags,
    id: data?.action?.id,
    action_program_name: trackNameList || null,
    '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    '# action completed':
      completedUserActions?.userActions?.totalCount ?? undefined,
    previous_screen: previousScreen,
  });
  analytics.people_set_once({
    $completed_actions: 0,
  });
  analytics.people_increment({
    $completed_actions: 1,
  });
};

export const AnalyticsImpactActionComplete = (
  trackName,
  actionTitle,
  userActionId,
  impactData
) => {
  const { Segment } = useSegment();
  analytics.track('action completed impact', {
    trackName,
    actionTitle,
    userActionId,
    impactType:
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]
        ?.impactType,
    impactName:
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]
        ?.name,
    impactUnitValue:
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]
        ?.impactUnitValue,
    impactUnit:
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]
        ?.impactUnit?.name,
  });
  Segment.trackWithProperties('action completed impact', {
    trackName,
    actionTitle,
    userActionId,
    impactType:
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]
        ?.impactType,
    impactName:
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]
        ?.name,
    impactUnitValue:
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]
        ?.impactUnitValue,
    impactUnit:
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]
        ?.impactUnit?.name,
  });
};
