import React, { useEffect, useState } from "react";
import { LanguageTranslation } from "utils/LanguageData";
import {
  LanguageData,
  LoggedInUserId,
  compostTrackData,
  trackingState,
} from "services/state";
import { useNavigation } from "@react-navigation/native";
import EWasteSteps from "./components/EWasteSteps";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { Platform } from "react-native";
import { useMutation } from "@apollo/client";
import {
  CREATE_COMPOST_USER_ACTION,
  GET_COMPOST_TRACK,
  GET_COMPOST_TRACK_LIST,
  GET_USER_ACTIONS,
} from "modules/Actions";
import { analyticsService } from "services/analytics";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
interface Props {
  route: any;
}

const EWasteActionScreen = ({ route }: Props) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const navigation = useNavigation<any>();
  const [userActionCreated, setUserActionCreated] = useState(false);
  const compostTrack = useRecoilValue(compostTrackData);
  const [loading, setLoading] = useState(false);
  const [currentUserAction, setCurrentUserAction] = useState();
  const trackingStateData = useRecoilValue(trackingState);
  const setTrackingState = useSetRecoilState(trackingState);
  const [EWasteLoading, setEWasteLoading] = useState(false);
  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);
  const [createEWasteUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [
      {
        GET_COMPOST_TRACK_LIST,
      },
    ],
  });

  useEffect(() => {
    if (trackingStateData?.mvpTrackExists == false) {
      setEWasteLoading(true);
      createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
    } else if (trackingStateData?.mvpTrackExists && !userActionCreated) {
      setEWasteLoading(true);
      createUserAction();
    }
  }, [trackingStateData]);

  const createTrackMembership = async (trackId: any) => {
     await createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS, GET_USER_ACTIONS],
    }).then((res)=>{
      createUserActionAfterTrack(res)
      }).catch((error)=>{
      console.log(JSON?.stringify(error))
    });
  };

  const createUserActionAfterTrack = async (item: any) => {
    const eWasteAction =
      item?.data?.createUserTrack?.userTrack?.track?.trackActions?.nodes?.find(
        (item: any) => item?.dataTags?.includes("E-waste MVP")
      );

    const result = await createEWasteUserAction({
      variables: {
        trackId: item?.data?.createUserTrack?.userTrack?.track?.id,
        userId: loggedInUserId,
        actionId: eWasteAction?.action?.id,
      },
      refetchQueries: [
        GET_COMPOST_TRACK_LIST,
        GET_COMPOST_TRACK,
        GET_USER_ACTIONS,
      ],
    });
    setUserActionCreated(true);
    setTrackingState({
      mvpTrackId: item?.data?.createUserTrack?.userTrack?.id,
      eWasteActionId: eWasteAction?.action?.id,
      eWasteUserActionid: result?.data?.createUserAction?.userAction?.id,
      eWasteUserActionExists: true,
      eWasteUserAction: result?.data?.createUserAction?.userAction,
      mvpTrackExists: true,
    });

    setCurrentUserAction(result?.data?.createUserAction?.userAction);
    setEWasteLoading(false);
  };

  const createUserAction = async () => {
    if (!trackingStateData) {
      return;
    }

    if (
      !trackingStateData.eWasteUserActionExists ||
      trackingStateData.eWasteUserAction?.complete == true
    ) {
      let actionId = trackingStateData.eWasteActionId;
      if (!actionId) {
        let dataIs = compostTrack?.tracks?.nodes[0]?.trackActions?.nodes?.find(
          (item: any) => item?.dataTags?.includes("E-waste MVP")
        );
        actionId = dataIs?.action?.id;
      }

      const result = await createEWasteUserAction({
        variables: {
          trackId: trackingStateData.mvpTrackId,
          userId: loggedInUserId,
          actionId: actionId,
        },
        refetchQueries: [
          GET_COMPOST_TRACK_LIST,
          GET_COMPOST_TRACK,
          GET_USER_ACTIONS,
        ],
      });
      setUserActionCreated(true);
      setTrackingState({
        trackId: trackingStateData.trackId,
        actionId: "",
        userActionid: result?.data?.createUserAction?.userAction?.id,
        userActionExists: true,
        userAction: result?.data?.createUserAction?.userAction,
        mvpTrackExists: true,
      });
      setCurrentUserAction(result?.data?.createUserAction?.userAction);
      setEWasteLoading(false);
    } else if (trackingStateData?.eWasteUserAction) {
      setCurrentUserAction(trackingStateData?.eWasteUserAction);
      setEWasteLoading(false);
    }
  };

  const handleNavigation = async () => {
    navigation.navigate("ImageUploadScreen", {
      userAction: currentUserAction,
    });
  };
  const openFullScreenMap = () => {
    analyticsService.track({
      event: "clicked_map_ewaste",
      userId: loggedInUserId,
    });
    navigation.navigate("EWasteMapScreen");
  };

  const handleLinkPress = (url: string) => {
    let link = "";
    analyticsService.track({
      event: "clicked_faq_ewaste",
      userId: loggedInUserId,
    });

    if (!url) {
      link = "http://" + "www.dashboard.earth/ewaste-faq";
    } else if (
      typeof url === "string" &&
      !url.startsWith("http://") &&
      !url.startsWith("https://")
    ) {
      link = "http://" + url;
    }

    navigation.navigate("WebViewEWaste", { url: link });
  };
  return (
    <EWasteSteps
      headerstyle={{ marginTop: Platform.OS === "ios" ? "15%" : "13%" }}
      onBackPress={() => {
        if (route?.params?.onboardingFlow && userActionCreated) {
          navigation.reset({
            index: 0,
            routes: [{ name: "CompostRoot" }],
          });
        } else {
          navigation.goBack();
        }
      }}
      EWasteLoading={EWasteLoading}
      loading={loading}
      headerText={LanguageTranslation("EWASTE_HEADER", language)}
      step1Title={LanguageTranslation("EWASTE_STEP_1", language)}
      step1HeaderTitle={LanguageTranslation("EWASTE_STEP_1_HEADER", language)}
      step1Body={LanguageTranslation("EWASTE_STEP_1_BODY", language)}
      mapHeading={LanguageTranslation("EWASTE_GET_DIRECTIONS", language)}
      urlheading={LanguageTranslation("EWASTE_STEP_1_INFO", language)}
      step2Title={LanguageTranslation("EWASTE_STEP_2", language)}
      step2HeaderTitle={LanguageTranslation("EWASTE_STEP_2_HEADER", language)}
      step3Title={LanguageTranslation("EWASTE_STEP_3", language)}
      step3HeaderTitle={LanguageTranslation("EWASTE_STEP_3_HEADER", language)}
      buttonText={LanguageTranslation("EWASTE_CTA", language)}
      ButtonOnpress={handleNavigation}
      OnMapPress={openFullScreenMap}
      OnLinkPress={handleLinkPress}
    />
  );
};

export default EWasteActionScreen;
