import React, { useCallback, useMemo, useState, useEffect } from "react";
import { Image, View, Text } from "react-native";
import { RouteProp, useIsFocused } from "@react-navigation/native";
import { WebView } from "react-native-webview";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import { StackNavigationProp } from "@react-navigation/stack";
import {
  actionDetailOpen,
  BranchParamsList,
  deepLinkModal,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserId,
  ObjectArrayList,
  PhotoUploadParams,
  TrackId,
  UserSavedBounds,
} from "../../services/state";
import {
  ActionItem,
  ACTION_DETAILS,
  IMPACT_DETAILS,
  CALENDAR_TASK,
  COMPLETE_ACTION,
  SAVE_ACTION,
  ACTION_QUESTIONS,
  CREATE_USER_ACTIONS,
  INCOMPLETE_USER_ACTIONS,
  COMPLETE_USER_ACTION,
  TREES_COMPLETE_ACTION,
  DELETE_SAVE_ACTION,
} from "modules/Actions";
import Colors from "constants/Colors";
import Screen from "components/Screen";
import {
  newUserActionState,
  newStateActionsTab,
  newStateSavedTab,
  userActionState,
} from "services/state";
import {
  actionItemAnalytics,
  AnalyticsOnCompletionOfAction,
  AnalyticsOnstartedOfAction,
  getMultiStepAction,
  HandlePressSave,
  HandlePressShare,
  HandlePressStep,
  IsCompletedAllRequiredSteps,
  UserActionItemId,
} from "./components/ActionsRefactorFunctions";
import AudioAction from "./components/Audio";
import Header from "./components/Header";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ACCESS_TOKEN } from "../../services/storage";
import { useSetRecoilState, useRecoilValue } from "recoil";
import { ActivityIndicator, Modal } from "react-native-paper";
import { styles } from "./styles";
import {
  ADD_USER_TO_PROGRAM,
  FILTERD_TRACKS_ACTION_LIST,
  GET_ALL_ACTIONS,
  GET_All_Track_and_Action,
  GET_PROGRAM_IMPACTS_LIST,
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACKS,
  GET_PROGRAM_TRACK_ACTIONS,
  GET_USER_JOINED_TRACKS,
  GET_USER_PROGRAM_TRACKS,
} from "modules/Program";
import { _askForCalendarPermissions } from "./components/CalendarStep";
import ActionScreenUI from "./components/ActionScreenUI";
import Button from "components/Button";
import { analytics } from "services/analytics";
import global from "services/global";
import { useSegment } from "hooks/useSegment";
import { COMPLETED_USER_ACTION } from "modules/Auth";
import { TRACK_OBJECT_DATA } from "modules/Objects";
import { AppsFlyer } from "constants/AppsFlyer";
import { callBranchWithoutVariable } from "utils/Branch";
interface Props {
  route: RouteProp<ParamList, "ActionScreen">;
  navigation: StackNavigationProp<ParamList, "ActionScreen">;
}

const ActionScreen: React.FC<Props> = ({ navigation, route }) => {
  const getLocationForBounds = useRecoilValue<any>(UserSavedBounds);
  const getObjectList = useRecoilValue<any>(ObjectArrayList);
  const ParamsList = useRecoilValue<any>(BranchParamsList);
  const setBranchParams = useSetRecoilState(BranchParamsList);
  const language = useRecoilValue(LanguageData);
  let trackId: any = useRecoilValue(TrackId);
  const { Segment } = useSegment();
  if (route?.params?.trackId) {
    trackId = route?.params?.trackId;
  }
  let id: any;
  let objectId: any;
  let objectArrayList: any;
  let fromYouTab: any;
  let latest: any;
  let Saved: any;
  if (route?.params) {
    id = getObjectList?.id || route?.params?.id;
    latest = route?.params?.latest;
    fromYouTab = route?.params?.tree;
    objectId = getObjectList?.objectId || route?.params?.objectId;
    objectArrayList =
      getObjectList?.objectArrayList || route?.params?.objectArrayList;
    Saved = route?.params?.Saved;
  }

  const { deepLinkData, ownerId } = route?.params;
  const setNewUserAction = useSetRecoilState(newUserActionState);
  const SetuserActionState = useSetRecoilState(userActionState);
  const [programDetailModal, setProgramDetailModal] = React.useState(false);
  const userActionStateValue = useRecoilValue(userActionState);
  const isFocused = useIsFocused();
  const setActionsTab = useSetRecoilState(newStateActionsTab);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setSavedActionsTab = useSetRecoilState(newStateSavedTab);
  const SethasBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const [userActionId, setuserActionId] = useState<any>([]);
  const [completeStepData, setCompleteStepData] = useState<Array<string>>([]);
  const [userActionList, setUserActionList] = useState<Array<string>>([]);
  const [buttonDisabled, setButton] = useState(true);
  const [notificationStep, setNotificationStep] = useState();
  const [settingModal, setSettingModal] = React.useState(false);
  const [savePressed, setSavePressed] = React.useState(false);
  const [checked, isChecked] = React.useState(false);
  const [checkUserActionState, isCheckUserActionState] = React.useState(true);
  const [oneStepComplete, setOneStepComplet] = React.useState(false);
  const photoUploadParam = useSetRecoilState(PhotoUploadParams);
  const setActionDetailOpen = useSetRecoilState(actionDetailOpen);
  const getActionDetailOpen = useRecoilValue(actionDetailOpen);
  const [loader, setLoader] = useState(false);
  const [isStepClicked, setStepClick] = React.useState(false);
  const [stepsCount, setStepsCount] = React.useState(0);
  const deeplinkModalValue = useRecoilValue(deepLinkModal);
  const setDeepLinkModal = useSetRecoilState(deepLinkModal);
  const [loadingModal, setLoadingModal] = useState(true);
  const [createUserMembershipFortrack] = useMutation(ADD_USER_TO_PROGRAM, {});
  const [enableActionItems, setEnableActionItems] = useState(false);
  const [alreadyEnrolled, setAlreadyEnrolled] = React.useState(false);

  useEffect(() => {
    photoUploadParam({});
    (async () => {
      const token = await AsyncStorage.getItem(ACCESS_TOKEN);
      if (!token) {
        navigation.navigate("Onboarding1");
      }
    })();
  }, []);

  const {
    data: trackData,
    loading: trackLoading,
    error: trackError,
  } = useQuery(GET_USER_PROGRAM_TRACKS, {
    variables: { trackId, userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  React.useEffect(() => {
    if (trackData) {
      const alreadyEnroll = trackData?.userTracks?.nodes?.find(
        (item: any) => item?.userId === loggedInUserId
      );
      if (alreadyEnroll) {
        setAlreadyEnrolled(true);
      } else {
        setAlreadyEnrolled(false);
      }
    }
  }, [trackData]);

  useEffect(() => {
    if (objectId && objectArrayList?.length > 0) {
      callTrackObject({ variables: { objectId: objectArrayList[0] } });
    }
  }, []);

  const [callTrackObject, { data: trackObject, error: trackObjectError }] =
    useLazyQuery(TRACK_OBJECT_DATA, {
      fetchPolicy: "network-only",
    });

  const [actionDetailQuery, { data, loading, error }] = useLazyQuery(
    ACTION_DETAILS,
    {
      fetchPolicy: "no-cache",
    }
  );

  const { data: calendarData } = useQuery(CALENDAR_TASK, {
    variables: { actionId: id },
    fetchPolicy: "network-only",
  });

  const { data: impactData } = useQuery(IMPACT_DETAILS, {
    variables: { actionId: id },
    fetchPolicy: "network-only",
  });
  useEffect(() => {
    if (!loading && data?.userAction && isMultiStepAction) {
      setUserActionList([...data?.userAction?.userActionItems?.nodes]);
      const stepsData = data?.userAction?.userActionItems?.nodes?.filter(
        (item: any) =>
          item?.actionItem?.itemOrder !== 0 &&
          item?.actionItem?.itemOrder !== null &&
          item?.actionItem?.isActive === true
      );
      const btnDisabled = stepsData?.every((item: any) => {
        return item.complete === true;
      });
      if (data?.action?.actionItems?.nodes.length > 0) {
        let count = 0;
        data?.action?.actionItems?.nodes.map((step: any) => {
          data?.userAction?.userActionItems?.nodes.find((item: any) => {
            if (item.actionItemId == step.id) {
              if (item?.complete) {
                setOneStepComplet(true);
              }
            }
          });
          if (
            step?.itemType?.name.trim() != "Add To Calendar" &&
            step?.itemType?.name?.trim() != "Video" &&
            step?.itemType?.name?.trim() != "audio" &&
            step?.itemType?.slug?.trim() != "update-object-avatar-image" &&
            step?.itemType?.slug?.trim() != "action-congratulation-impact" &&
            step?.itemType?.slug?.trim() != "notification-request" &&
            step?.itemType?.slug?.trim() !=
              "action-congratulation-impact-you-screen" &&
            step?.itemOrder !== 0 &&
            step?.itemOrder !== null
          ) {
            count++;
          } else if (step?.itemType?.name === "notification request") {
            setNotificationStep(step);
          }
          if (
            step?.itemType?.name === "Video" ||
            step?.itemType?.name === "audio"
          ) {
            data?.userAction?.userActionItems?.nodes.find((item: any) => {
              if (item.actionItemId === step.id) {
                if (!item?.complete) {
                  completeMutation(step);
                }
              }
            });
          }
          setStepsCount(count);
        });
      }
      if (btnDisabled) {
        setButton(false);
      }
      if (deeplinkModalValue) {
        SethasBranchDeepLink(true);
        setProgramDetailModal(true);
        setDeepLinkModal(false);
      }
    }
  }, [loading, data]);

  const checkStepCompeletion = () => {
    if (data) {
      data?.action?.actionItems?.nodes.map((step: any) => {
        data?.userAction?.userActionItems?.nodes.find((item: any) => {
          if (item.actionItemId == step.id) {
            if (item?.complete) {
              setOneStepComplet(true);
            }
          }
        });
      });
    }
  };
  useEffect(() => {
    if (isFocused) {
      checkStepCompeletion();
    }
    if (isFocused && oneStepComplete && isStepClicked) {
      let userActionIdIs = userActionId[0]?.id || userActionId;
      AnalyticsOnstartedOfAction(
        data,
        userActionIdIs,
        trackObject,
        loggedInUserId,
        ParamsList
      );
      setStepClick(false);
    }
  }, [isFocused, data, oneStepComplete]);

  const { data: questionsData, loading: questionsLoading } = useQuery(
    ACTION_QUESTIONS,
    {
      variables: { ActionQuestions1: id },
      fetchPolicy: "network-only",
    }
  );

  const userActionSaveId = useMemo(() => {
    const userSavedActions =
      data?.userFilterActions?.userSavedActions?.nodes?.find(
        (node: any) => node.actionId === id
      );
    if (userSavedActions) {
      return userSavedActions?.id;
    }
    return null;
  }, [data, id]);

  const [complete] = useMutation(COMPLETE_ACTION);
  const [treesCompletion] = useMutation(TREES_COMPLETE_ACTION);

  const [save, { loading: saving }] = useMutation(SAVE_ACTION, {
    variables: { userId: loggedInUserId, actionId: id },
  });

  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION);

  const [deleteSave, { loading: deletingSave }] = useMutation(
    DELETE_SAVE_ACTION,
    {
      variables: { id: userActionSaveId },
    }
  );
  const [createUserActions] = useMutation(CREATE_USER_ACTIONS);

  const {
    data: InCompleteuserActionsData,
    loading: InCompleteuserActionsLoading,
  } = useQuery(INCOMPLETE_USER_ACTIONS, {
    variables: { actionId: id, userId: loggedInUserId },fetchPolicy:"network-only"
  });

  useEffect(() => {
    if (InCompleteuserActionsLoading) {
      setLoadingModal(true);
    }
    if (!InCompleteuserActionsLoading && InCompleteuserActionsData) {
      if (InCompleteuserActionsData?.userActions?.nodes?.length > 0) {
        setuserActionId(InCompleteuserActionsData?.userActions?.nodes[0].id);
        if (objectArrayList?.length > 0) {
          if (
            objectArrayList?.length >
            InCompleteuserActionsData?.userActions?.nodes?.length
          ) {
            InCompleteuserActionsData?.userActions?.nodes?.map((item: any) => {
              objectArrayList?.map((value: any) => {
                if (value !== item?.object?.id) {
                  createUserAction(value);
                }
              });
            });
          } else {
            setuserActionId(InCompleteuserActionsData?.userActions?.nodes);
          }
        }
        actionDetailQuery({
          variables: {
            trackId: trackId,
            actionId: id,
            userId: loggedInUserId,
            userActionId: InCompleteuserActionsData?.userActions?.nodes[0].id,
          },
        });
      } else {
        if (userActionStateValue && checkUserActionState) {
          if (
            objectArrayList?.length > 0 &&
            objectArrayList?.length >
              InCompleteuserActionsData?.userActions?.nodes?.length
          ) {
            objectArrayList?.map((item: any) => {
              createUserAction(item);
            });
          } else {
            createUserAction(objectId);
          }
        }
      }
    }
  }, [InCompleteuserActionsData, InCompleteuserActionsLoading]);

  const createUserAction = (objectID: any) => {
    if (objectID) {
      createUserActions({
        variables: {
          userId: loggedInUserId,
          objectId: objectID,
          actionId: id,
          trackId: trackId,
        },
        refetchQueries: [INCOMPLETE_USER_ACTIONS],
      });
    } else {
      createUserActions({
        variables: { userId: loggedInUserId, actionId: id, trackId: trackId },
        refetchQueries: [INCOMPLETE_USER_ACTIONS],
      });
    }
  };

  const [completedSteps, setCompletedSteps] = useState<Array<string>>([]);

  const completors = useMemo(() => {
    let array: any = [];
    data?.action?.userActions?.nodes?.map((a: any) =>
      array.push({ ...a.user, id: a.id })
    );
    return array;
  }, [data]);

  useEffect(() => {
    if (data && userActionId && !getActionDetailOpen) {
      let imapcts;
      if (data?.action?.actionImpacts?.nodes?.length > 0) {
        imapcts = data?.action?.actionImpacts?.nodes?.find((item: any) =>
          item?.impact?.dataTags?.find(
            (value: any) => value === "mixpanel-impact"
          )
        );
      }
      let userActionIdIs = userActionId[0]?.id || userActionId;
      let previousDeepLink =
        ParamsList?.link || ParamsList?.actionId || ParamsList?.trackId
          ? true
          : false;
      analytics.track("action_opened", {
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
        name: "action_opened",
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
      callBranchWithoutVariable("action_opened", dataIs);
      const eventName = "action_opened";
      const eventValues = { af_action_name: data?.action?.name };
      AppsFlyer(eventName, eventValues);
      setActionDetailOpen(true);
    }
  }, [data, userActionId]);

  const steps = useMemo(() => {
    let stepData = data?.action?.actionItems?.nodes;
    if (data?.action?.actionItems?.nodes?.length > 0) {
      setCompleteStepData(stepData);
      stepData = data?.action?.actionItems?.nodes?.filter(
        (item: any) => item?.itemOrder !== 0 && item?.itemOrder !== null
      );
    }
    return stepData;
  }, [data]);

  const isMultiStepAction = useMemo(() => {
    return getMultiStepAction(data);
  }, [data]);

  const isCompletedAllRequiredSteps = useMemo(() => {
    return IsCompletedAllRequiredSteps(data);
  }, [data]);

  const handlePressAddToCalender = async () => {
    callFunction(null);
  };

  const callFunction = async (multiStepData: any) => {
    _askForCalendarPermissions(
      multiStepData,
      calendarData,
      steps,
      data,
      analytics,
      Segment,
      loggedInUserId,
      completeMutation
    );
  };

  const callTreeMutation = async (objectId: any, userActionIdValue: any) => {
    let responseData;
    await treesCompletion({
      variables: {
        objectId,
        userId: loggedInUserId,
        userActionId: userActionIdValue,
      },
      refetchQueries: [
        GET_All_Track_and_Action,
        FILTERD_TRACKS_ACTION_LIST,
        GET_ALL_ACTIONS,
        COMPLETED_USER_ACTION,
        GET_PROGRAM_TRACK_ACTIONS,
        ACTION_DETAILS,
        GET_PROGRAM_IMPACTS_LIST,
        GET_PROGRAM_TRACKS,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
        INCOMPLETE_USER_ACTIONS,
      ],
    }).then(async (response) => {
      responseData = response;
    });
    return responseData;
  };

  const handlePressComplete = async () => {
    let result: any;
      setLoader(true);
      SetuserActionState(false);
      isCheckUserActionState(false);
      let userActionIdIs = userActionId[0]?.id || userActionId;
      trackObject;
      AnalyticsOnCompletionOfAction(
        data,
        userActionIdIs,
        trackObject,
        loggedInUserId,
        ParamsList,
        setBranchParams
      );
      if (objectId) {
        if (objectArrayList?.length > 0) {
          objectArrayList?.map(async (value: any, index: any) => {
            result = await callTreeMutation(value, userActionId[index]?.id);
            if (index === objectArrayList?.length - 1) {
              const { userAction } =
                result?.data?.updateUserAction ||
                result?.data?.createUserAction;
              navigation.navigate("ActionCompleted", {
                from: route?.params?.from,
                trackId: trackId,
                ownerId: ownerId,
              });
            }
          });
        } else {
          result = await callTreeMutation(objectId, userActionId);
        }
      } else {
        result = await complete({
          variables: { userId: loggedInUserId, userActionId },
          refetchQueries: [
            GET_All_Track_and_Action,
            FILTERD_TRACKS_ACTION_LIST,
            GET_ALL_ACTIONS,
            COMPLETED_USER_ACTION,
            GET_PROGRAM_TRACK_ACTIONS,
            ACTION_DETAILS,
            GET_PROGRAM_IMPACTS_LIST,
            GET_PROGRAM_TRACKS,
            GET_PROGRAM_OBJECT_CARE_ACTIONS,
            INCOMPLETE_USER_ACTIONS,
          ],
        });
      }
    
    const { userAction } =
      result?.data?.updateUserAction || result?.data?.createUserAction;
    setNewUserAction(userAction);
    if (alreadyEnrolled !== true) {
      createTrackMembership();
    }
    navigation.navigate("ActionCompleted", {
      from: route?.params?.from,
      trackId: trackId,
      ownerId: ownerId,
    });
    setLoader(false);
  };

  const createTrackMembership = () => {
    createUserMembershipFortrack({
      variables: {
        trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    }).then((response: any) => {});
  };

  const handlePressBack = () => {
    // setbackDisable(true);
    setActionDetailOpen(false);
    if (latest === true) {
      setSavedActionsTab(false);
      setActionsTab(true);
    }
    if (Saved === true) {
      setActionsTab(false);
      setSavedActionsTab(true);
    }
    if (!Saved && !latest) {
      SethasBranchDeepLink(true);
    }
    if (deepLinkData) {
      navigation.navigate("ProgramsDetail", {
        ownerId: deepLinkData?.ownerId,
        trackId: deepLinkData?.id,
        trackItem: deepLinkData,
      });
    }
      if (route?.name === "ActionScreen") {
        navigation.navigate("ActionFirstScreen");
      } else if (route?.name === "HomeActionScreen") {
        navigation.replace("Root", {
          screen: "HomeScreen",
        });
      } else if (route?.name === "ExploreActionScreen") {
        navigation.replace("CompostRoot", {
          screen: "Explore",
        });
      } 
      else if (route?.name === "TreeActionScreen") {
        navigation.replace("CompostRoot", {
          screen: "Explore",
        });
      } 
      else {
        navigation.goBack();
    }
  };

  const handlePressSave = async () => {
    setSavePressed(true);
      HandlePressSave(
        userActionSaveId,
        deleteSave,
        save,
        data,
        loggedInUserId,
        id,
        trackId
      );
  };

  useEffect(() => {
    if (savePressed) {
      let previousDeepLink =
        ParamsList?.actionId || ParamsList?.trackId ? true : false;
      analytics.track("action_saved", {
        action_name: data?.action?.name,
        action_title: data?.action?.localeStrings?.title,
        action_tags: data?.action?.tags,
        action_owner: data?.action?.owner?.displayName,
        track_name: data?.track?.name,
        track_owner: data?.track?.owner?.displayName,
        track_action_data_tags:
          data?.action?.trackActions?.nodes?.length > 0
            ? data?.action?.trackActions?.nodes[0]?.dataTags
            : [],
        previous_screen: previousDeepLink
          ? "deep_link"
          : global.previous_screen || "home_tab",
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "action_saved",
        data: {
          action_name: data?.action?.name,
          action_title: data?.action?.localeStrings?.title,
          action_tags: data?.action?.tags,
          action_owner: data?.action?.owner?.displayName,
          track_name: data?.track?.name,
          track_owner: data?.track?.owner?.displayName,
          track_action_data_tags:
            data?.action?.trackActions?.nodes?.length > 0
              ? data?.action?.trackActions?.nodes[0]?.dataTags
              : [],
          previous_screen: previousDeepLink
            ? "deep_link"
            : global.previous_screen || "home_tab",
        },
      });
    }
  }, [savePressed]);
  const handlePressShare = useCallback(async () => {
    HandlePressShare(data, trackObject, id, trackId, loggedInUserId, language);
  }, [data]);

  const completeMutation = async (step: any) => {
    const SelectedUserActionItem =
      data?.userAction?.userActionItems?.nodes.find(
        (item: any) => item?.actionItem?.id === step.id
      );
    actionItemAnalytics(
      "action_item_completed",
      loggedInUserId,
      data?.track,
      data?.action,
      step
    );
    completeUserAction({
      variables: { userActionItemId: SelectedUserActionItem?.id },
      refetchQueries: [
        ACTION_DETAILS,
        GET_All_Track_and_Action,
        FILTERD_TRACKS_ACTION_LIST,
        GET_ALL_ACTIONS,
        GET_PROGRAM_IMPACTS_LIST,
        INCOMPLETE_USER_ACTIONS,
      ],
    }).then((response) => {
      setCompletedSteps([
        ...completedSteps.filter((stepId) => stepId !== step.id),
        step.id,
      ]);
    });
  };

  let media = data ? (
    <Image style={styles.image} source={{ uri: data?.action?.photo?.url }} />
  ) : null;

  if (data && !isMultiStepAction) {
    if (data?.action?.actionItems?.nodes?.length > 0) {
      // currently assuming only one actionItem
      const [actionItem] = data?.action?.actionItems?.nodes;
      if (actionItem?.itemType?.name === "Audio") {
        media = (
          <AudioAction
            image={data?.action?.photo?.url}
            audio={{
              link: actionItem.url,
              type: "audio/mpeg",
            }}
          />
        );
      } else if (actionItem?.itemType?.name === "Video") {
        media = (
          <WebView
            style={styles.webView}
            mediaPlaybackRequiresUserAction={true}
            javaScriptEnabled
            domStorageEnabled
            source={{ uri: actionItem?.url }}
          />
        );
      }
    }
  }

  const handleCheckBoxPress = (checked: any) => {
    setSettingModal(!checked);
    isChecked(checked);
  };

  const handleSubmit = () => {
    completeUserAction({
      variables: { text: checked, userActionItemId: NotificationId() },
      refetchQueries: [
        INCOMPLETE_USER_ACTIONS,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
        GET_PROGRAM_TRACK_ACTIONS,
        GET_PROGRAM_TRACKS,
      ],
    });
  };

  const handlePressStep = (step: ActionItem) => {
      HandlePressStep(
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
        data?.track?.name,
        loggedInUserId,
        route?.params?.from,
      );
      if (!oneStepComplete) {
        setStepClick(true);
      }
  };

  const NotificationId = () => {
    return UserActionItemId(data);
  };

  useEffect(() => {
    if (data && !savePressed) {
      let index = 0;
      if (
        data?.action?.actionStatusUserActions?.nodes?.length > 1 &&
        data?.action?.actionStatusUserActions?.nodes[0]?.complete === false &&
        data?.action?.actionStatusUserActions?.nodes[0]?.actionStarted === null
      ) {
        index = 1;
      }
      let actionData = data?.action?.actionStatusUserActions?.nodes[index];
      if (actionData) {
        if (actionData?.complete === false) {
          // if(actionData?.actionStarted !== null){
          //   // RETURN_AND_FINISH
          // }
        } else {
          setEnableActionItems(false);
          // COMPLETED
        }
      }
      setLoadingModal(false);
    }
  }, [data]);

  return (
    <Screen style={styles.container}>
      <Header
        right
        title={""}
        isSaved={userActionSaveId !== null}
        saveDisabled={saving || deletingSave}
        // backDisable={backDisable}
        navigation={navigation}
        onPressBack={handlePressBack}
        onPressSave={handlePressSave}
        onPressShare={handlePressShare}
      />
      {loading || loadingModal ? (
        <ActivityIndicator
          style={{ flex: 1 }}
          color={Colors.Tagsblack}
          size="small"
        />
      ) : (
        <ActionScreenUI
          buttonDisabled={buttonDisabled}
          enableActionItems={enableActionItems}
          data={data}
          completors={completors}
          steps={steps}
          calendarData={calendarData}
          handlePressAddToCalender={handlePressAddToCalender}
          isMultiStepAction={isMultiStepAction}
          stepsCount={stepsCount}
          handlePressStep={handlePressStep}
          completedSteps={completedSteps}
          handleCheckBoxPress={handleCheckBoxPress}
          loader={loader}
          settingModal={settingModal}
          setSettingModal={setSettingModal}
          handlePressComplete={handlePressComplete}
          isCompletedAllRequiredSteps={isCompletedAllRequiredSteps}
          handleSubmit={handleSubmit}
          notificationStep={notificationStep}
        />
      )}
      <Modal visible={programDetailModal}>
        <View style={styles.modalContainer}>
          <Text
            style={styles.modalTitle}
          >{`You have been added to  ${data?.track?.name} path, which includes the ${data?.action?.localeStrings?.title} `}</Text>
          <Button
            label="Got it"
            style={styles.modalBtn}
            onPress={() => setProgramDetailModal(false)}
          />
        </View>
      </Modal>

    </Screen>
  );
};

export default ActionScreen;
