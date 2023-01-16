import { ACTION_DETAILS } from 'modules/Actions';
import { SAVED_USER_ACTION } from 'modules/Auth';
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
    analytics.track('action card - bookmark', {
      type: data?.action?.localeStrings?.completedActionText || 'OK',
      title: data?.action?.localeStrings?.title,
      id: data?.action?.id,
      'est. completion time (min)': data?.action?.timeRequired?.minutes,
      '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: 'action card - bookmark', data: {
        type: data?.action?.localeStrings?.completedActionText || 'OK',
        title: data?.action?.localeStrings?.title,
        id: data?.action?.id,
        'est. completion time (min)': data?.action?.timeRequired?.minutes,
        '# users completed': data?.action?.userActions?.totalCount ?? undefined,
      }
    });
    analytics.getPeople().setOnce({
      $bookmarks: 0,
    });
    analytics.getPeople().increment({
      $bookmarks: 1,
    });
    await save({
      variables: { userId: loggedInUserId,actionId, trackId},
      refetchQueries: [
        ACTION_DETAILS,
        SAVED_USER_ACTION,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
      ],
    });
  }
};

export const HandlePressShare = async (data, id, trackId, loggedInUserId) => {
  const { Segment } = useSegment();
  analytics.track('action card - share', {
    id: data?.action?.id,
    trackId: trackId,
    title: data?.action?.localeStrings?.title,
    type: data?.action?.localeStrings?.callToAction,
    '# users completed': data?.action?.userActions?.totalCount ?? undefined,
    'est. completion time (min)': data?.action?.timeRequired,
  });
  Segment?.cio?.track(loggedInUserId, {
    name: 'action card - share', data: {
      id: data?.action?.id,
      trackId: trackId,
      title: data?.action?.localeStrings?.title,
      type: data?.action?.localeStrings?.callToAction,
      '# users completed': data?.action?.userActions?.totalCount ?? undefined,
      'est. completion time (min)': data?.action?.timeRequired,
    }
  });
  const Response = await fetch(`https://api2.branch.io/v1/url`, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    method: 'POST',
    body: JSON.stringify({
      branch_key: Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ?? Constants?.manifest?.extra?.branchApiKey,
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

export const HandlePressShareStatusesModal = async (data, id, trackId) => {
  const Response = await fetch(`https://api2.branch.io/v1/url`, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    method: 'POST',
    body: JSON.stringify({
      branch_key: Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ?? Constants?.manifest?.extra?.branchApiKey,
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
  const { Segment } = useSegment();
  const SelectedUserActionItem = userActionList.find(
    (item) => item?.actionItem?.id === step.id
  );
  const tagLink =
    data?.action?.owner?.organizationProfileByOrganizationId?.name ?? undefined;
  const url = data?.action?.url;
  // const navigateToImpact = completeStepData?.find(
  //   (step) => step?.itemType?.slug === 'impact-input-numeric'
  // );
  let imageURlIS = step?.badgeImage?.url ?? data?.action?.shareImage?.url ??
    'https://images.squarespace-cdn.com/content/v1/625e14c7b6ec2f6407ae876e/8903d766-b280-4749-84a7-80f03b5085c0/DBE+Seafoam+Logo.png?format=1500w';
  if (step?.itemType?.slug === 'pledge') {
    const Response = await fetch(`https://api2.branch.io/v1/url`, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      method: 'POST',
      body: JSON.stringify({
        branch_key:
          Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ?? Constants?.manifest?.extra?.branchApiKey,
        data: {
          $og_title: data?.action?.localeStrings?.title,
          $og_description: data?.action?.localeStrings?.description,
          $og_image_url: imageURlIS,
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
    analytics.track('action item - pledge opened', {
      actionTitle: data?.action?.localeStrings?.title,
      actionItemTitle: step?.localeStrings?.name,
      trackName: trackName
    });
    Segment?.cio?.track(loggedInUserId, {
      name: 'action item - pledge opened', data: {
        actionTitle: data?.action?.localeStrings?.title,
        actionItemTitle: step?.localeStrings?.name,
        trackName: trackName
      }
    });
    navigation.navigate('PledgeScreen', {
      stepData: step,
      data,
      imageURlIS,
      userActionId,
      trackId: trackId,
      url: url,
      trackName
    });
  } else if (step?.itemType?.slug === 'more-info') {
    navigation.navigate('MoreInfoActionDetail', {
      stepData: step,
      id: SelectedUserActionItem?.id,
      actionId: id,
      link: tagLink,
      urlLink: url,
    });
  } else if (
    ['create-a-tree', 'object-creation'].includes(step?.itemType?.slug)
  ) {
    if (step?.itemType?.slug === 'create-a-tree') {
      navigation.navigate('GardenRegisterScreen', {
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
      navigation.navigate('GardenRegisterScreen', { stepData: step });
    }
  } else if (step?.itemType?.slug === 'impact-input-numeric') {
    navigation.navigate('CompostLogScreen', {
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
      step?.itemType?.name === 'Verification Photo Upload' ||
      step?.itemType?.name === 'Photo Upload' ||
      step?.itemType?.slug === 'verification-photo-upload-home' ||
      step?.itemType?.slug === 'verification-photo-upload-event' ||
      step?.itemType?.slug === 'verification-photo-location'
    ) {
      callSegmentForPhoto('action item - photo upload started', data, loggedInUserId);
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
        step?.itemType?.slug === 'verification-photo-upload-home' ||
        step?.itemType?.slug === 'verification-photo-upload-event' ||
        step?.itemType?.slug === 'verification-photo-location'
      ) {
        if (
          step?.itemType?.slug === 'verification-photo-upload-home' &&
          getLocationForBounds === null
        ) {
          navigation.navigate('UpdateUserLocation', { paramValues });
        } else {
          navigation.navigate('DetailPhotoUpload', {
            paramValues,
            userLocationSetup: true,
          });
        }
      } else {
        navigation.navigate('DetailPhotoUpload', { paramValues });
      }
    } else if (step?.itemType?.name === 'Form') {
      if (
        !questionsLoading &&
        questionsData?.action?.forms?.nodes[0]?.questions?.nodes?.length > 0
      ) {
        navigation.navigate('FormActionScreen', {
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
    } else if (step?.itemType?.slug === 'calendar-multi-step') {
      callFunction(step);
    } else {
      completeMutation(step);
      navigation.navigate('WebView', {
        uri: step.url,
      });
    }
  }
};

export const callSegmentForPhoto = (actionName, data, loggedInUserId) => {
  const { Segment } = useSegment();
  analytics.track(actionName, { title: data?.action?.localeStrings?.title });
  Segment?.cio?.track(loggedInUserId, {
    name: actionName, data: {
      title: data?.action?.localeStrings?.title,
    }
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
  objectId,
  actionOwnerName,
  trackName,
  data,
  completedUserActions,
  previousScreen,
  loggedInUserId
) => {
  const { Segment } = useSegment();
  analytics.track('navigation - completed actions');
  if(objectId){
    analytics.track('recurring action card - completed', {
      $actionOwnerName: actionOwnerName,
      $uuid: data?.action?.id,
      $title: data?.action?.title,
      'action_program_name': trackNameList,
      'action_tags': data?.action?.tags || [],
      $object_path_name: trackName,
    });
    Segment?.cio?.track(loggedInUserId,{name:'recurring action card - completed', data:{
      'Action Owner Name': actionOwnerName,
      'UUID': data?.action?.id,
      'Title': data?.action?.title,
      'action_program_name': trackNameList,
      'action_tags': data?.action?.tags || [],
      'Object path name': trackName,
    }});
  }else{
    analytics.track('action card - completed', {
      $action_owner_name: actionOwnerName,
      $care_track_name: objectId ? trackName : "",
      $type: data?.action?.callToAction,
      $name: data?.action?.title,
      'action_tags': data?.action?.tags,
      $id: data?.action?.id,
      'action_program_name': trackName,
      '# users completed': data?.action?.userActions?.totalCount ?? undefined,
      '# action completed': completedUserActions?.userActions?.totalCount ?? undefined,
      $previous_screen: previousScreen,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: 'action card - completed', data: {
        'Action owner name': actionOwnerName,
        'Type': data?.action?.callToAction,
        'Care track name': objectId ? trackName : "",
        'Name': data?.action?.title,
        'action_tags': data?.action?.tags,
        id: data?.action?.id,
        'action_program_name': trackName,
        '# users completed': data?.action?.userActions?.totalCount ?? undefined,
        '# action completed':
          completedUserActions?.userActions?.totalCount ?? undefined,
        'Previous screen': previousScreen,
      }
    });
  }

  analytics.getPeople().setOnce({
    $completed_actions: 0,
  });
  analytics.getPeople().increment({
    $completed_actions: 1,
  });
};

export const AnalyticsOnstartedOfAction = (
  trackNameList,
  objectId,
  actionOwnerName,
  trackName,
  data,
  completedUserActions,
  previousScreen,
  loggedInUserId
) => {
  const { Segment } = useSegment();
  if(objectId){
    analytics.track('recurring action - started', {
      $actionOwnerName: actionOwnerName,
      $uuid: data?.action?.id,
      $title: data?.action?.title,
      'action_program_name': trackNameList,
      'action_tags': data?.action?.tags || [],
      $object_path_name: trackName,
    });
    Segment?.cio?.track(loggedInUserId,{name:'recurring action - started', 
    data:{
      'Action Owner Name': actionOwnerName,
      'UUID': data?.action?.id,
      'Title': data?.action?.title,
      'action_program_name': trackNameList,
      'action_tags': data?.action?.tags || [],
      'Object path name': trackName,
    }});
  }else{
    analytics.track('action card - started', {
      $action_owner_name: actionOwnerName,
      $care_track_name: objectId ? trackName : "",
      $type: data?.action?.callToAction,
      $name: data?.action?.title,
      'action_tags': data?.action?.tags,
      id: data?.action?.id,
      'action_program_name': trackName,
      '# users completed': data?.action?.userActions?.totalCount ?? undefined,
      '# action completed':
        completedUserActions?.userActions?.totalCount ?? undefined,
      $previous_screen: previousScreen,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: 'action card - started', data: {
        'Action owner name': actionOwnerName,
        'Type': data?.action?.callToAction,
        'Care track name': objectId ? trackName : "",
        'Name': data?.action?.title,
        'action_tags': data?.action?.tags,
        id: data?.action?.id,
        'action_program_name': trackName,
        '# users completed': data?.action?.userActions?.totalCount ?? undefined,
        '# action completed':
          completedUserActions?.userActions?.totalCount ?? undefined,
        'Previous screen': previousScreen,
      }
    });
  }
  analytics.getPeople().setOnce({
    $completed_actions: 0,
  });
  analytics.getPeople().increment({
    $completed_actions: 1,
  });
};

export const AnalyticsImpactActionComplete = (
  trackName,
  actionTitle,
  userActionId,
  impactData,
  loggedInUserId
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
  Segment?.cio?.track(loggedInUserId, {
    name: 'action completed impact', data: {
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
    }
  });
};


export const AnalyticsForPopUpModal = (
  trackName,
  actionTitle,
  eventName,
  loggedInUserId
) => {
  const { Segment } = useSegment();
  analytics.track(eventName, {
    title: actionTitle,
    trackName: trackName
  });
  Segment?.cio?.track(loggedInUserId, {
    name: eventName, data: {
      title: actionTitle,
      trackName: trackName    
    }
  });
};