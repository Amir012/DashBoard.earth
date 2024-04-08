import OhmConnectSteps from "./components/OhmConnectSteps";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import {
  LanguageData,
  trackingState,
  compostTrackData,
  LoggedInUserId,
} from "services/state";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import CustomHeader from "../Tracking/components/HeaderComponent";
import { useEffect, useState } from "react";
import { useMutation } from "@apollo/client";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
import { CREATE_COMPOST_USER_ACTION, GET_USER_ACTIONS } from "modules/Actions";
import { analyticsService } from "../../services/analytics";
const OhmConnectStepsScreen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const trackingStateData = useRecoilValue(trackingState);
  const compostTrack = useRecoilValue(compostTrackData);
  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createOhmConnectUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const setTrackingState = useSetRecoilState(trackingState);
  const [currentUserAction, setCurrentUserAction] = useState();
  const [userActionCreated, setUserActionCreated] = useState(false);
  const [OHMLoading,setOHMLoading]=useState(false);
  const onStep1ActionPress = () => {
    analyticsService.track({
      event: "clicked_ohmconnect_signup",
      userId: loggedInUserId,
    });
    const url =  "https://refer.ohm.co/hello999";
    navigation.navigate("Learn",{params:url,screen:"OhmConnectStepsScreen"})
  };

  const onStep3ActionPress = () => {
    analyticsService.track({
      event: "clicked_ohmconnect_screenshot_upload",
      userId: loggedInUserId,
    });
    navigation.navigate("OhmImageUploadScreen", {
      userAction: currentUserAction,
    });
  };

  const onBackPress = () => {
    if (userActionCreated) {
      navigation.replace("TrackingRoot", {
        screen: "Track",
        params: {
          screen: "TrackingHome",
          params: {
            openActionSheet: true,
          },
        },
      });
    } else {
      navigation.goBack();
    }
  };

  const createUserAction = async () => {
    if (!trackingStateData) {
      return;
    }

    if (
      !trackingStateData.OhmConnectUserActionExists ||
      trackingStateData.OhmConnectUserAction?.complete == true
    ) {
      let actionId = trackingStateData.OhmConnectActionId;
      if (!actionId) {
        let dataIs = compostTrack?.tracks?.nodes[0]?.trackActions?.nodes?.find(
          (item: any) => item?.dataTags?.includes("OhmconnectMVP")
        );
        actionId = dataIs?.action?.id;
      }

      const result = await createOhmConnectUserAction({
        variables: {
          trackId: trackingStateData.mvpTrackId,
          userId: loggedInUserId,
          actionId: actionId,
        },
        refetchQueries: [
          GET_USER_ACTIONS,
        ],
      });
      setUserActionCreated(true);
      setTrackingState({
        mvpTrackId: trackingStateData.mvpTrackId,
        OhmConnectActionId: "",
        OhmConnectUserActionid: result?.data?.createUserAction?.userAction?.id,
        OhmConnectUserActionExists: true,
        mvpTrackExists: true,
      });
      setCurrentUserAction(result?.data?.createUserAction?.userAction);
      setOHMLoading(false);
    } else if (trackingStateData?.OhmConnectUserAction) {
      setOHMLoading(false);
      setCurrentUserAction(trackingStateData?.OhmConnectUserAction);
    }
  };

  const createTrackMembership = async (trackId: any) => {
    await createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS, GET_USER_ACTIONS],
    })
      .then((res) => {
        createUserActionAfterTrack(res);
      })
      .catch((error) => {
        console.log(JSON?.stringify(error));
      });
  };

  const createUserActionAfterTrack = async (item: any) => {
    const OhmConnectAction =
      item?.data?.createUserTrack?.userTrack?.track?.trackActions?.nodes?.find(
        (item: any) => item?.dataTags?.includes("OhmconnectMVP")
      );

    const result = await createOhmConnectUserAction({
      variables: {
        trackId: item?.data?.createUserTrack?.userTrack?.track?.id,
        userId: loggedInUserId,
        actionId: OhmConnectAction?.action?.id,
      },
      refetchQueries: [
        GET_USER_ACTIONS,
      ],
    }).then((res)=>{
      setUserActionCreated(true);
      setCurrentUserAction(res?.data?.createUserAction?.userAction);
      setTrackingState({
        mvpTrackId: item?.data?.createUserTrack?.userTrack?.id,
        OhmConnectActionId: OhmConnectAction?.action?.id,
        OhmConnectUserActionid: res?.data?.createUserAction?.userAction?.id,
        OhmConnectUserActionExists: true,
        OhmConnectUserAction: res?.data?.createUserAction?.userAction,
        mvpTrackExists: true,
      });
    }).catch((error)=>{
      alert(JSON?.stringify(error))
    });
    setOHMLoading(false);
  };

  useEffect(() => {
    if (trackingStateData?.mvpTrackExists == false) {
      setOHMLoading(true)
      createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
    } else if (trackingStateData?.mvpTrackExists && !userActionCreated) {
      setOHMLoading(true);
      createUserAction();
    }
  }, [trackingStateData]);
  let imageIs = ImageTranslation("OHM_CONNECT_SCREENSHOT", language)
  ? { uri: ImageTranslation("OHM_CONNECT_SCREENSHOT", language) }
  : require("../../assets/images/ohmPhone.png");
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <CustomHeader onBackPress={onBackPress} />
      <OhmConnectSteps
        onStep1ActionPress={onStep1ActionPress}
        onStep3ActionPress={onStep3ActionPress}
        loading={OHMLoading}
        OHMImage={imageIs}
        step1ActionText={
          LanguageTranslation("OHMCONNECT_STEP_1_CTA", language) ??
          "Sign up for OhmConnect →"
        }
        step1BodyText={
          LanguageTranslation("OHM_CONNECT_STEP_1_BODY", language) ??
          "You’ll enter your zip code, link your SCE or SDG&E account to OhmConnect, and answer a few questions about your energy usage."
        }
        step1NameText={
          LanguageTranslation("OHMCONNECT_STEP_1_HEADER", language) ??
          "Sign up for OhmConnect"
        }
        step1TitleText={
          LanguageTranslation("OHMCONNECT_STEP_1", language) ?? "Step 1"
        }
        step2BodyText={
          LanguageTranslation("OHMCONNECT_STEP_2_BODY", language) ??
          "Once you’ve made your account, grab a screenshot of your OhmConnect home page to show us you’ve signed up."
        }
        step2NameText={
          LanguageTranslation("OHMCONNECT_STEP_2_HEADER", language) ??
          "Take a screenshot"
        }
        step2TitleText={
          LanguageTranslation("OHMCONNECT_STEP_2", language) ?? "Step 2"
        }
        step3ActionText={
          LanguageTranslation("OHMCONNECT_STEP_3_CTA", language) ??
          "Upload screenshot →"
        }
        step3BodyText={
          LanguageTranslation("OHMCONNECT_STEP_3_HEADER", language) ??
          "Return to this page, upload your screenshot, and earn 20 sprouts!"
        }
        step3TitleText={
          LanguageTranslation("OHMCONNECT_STEP_3", language) ?? "Step 3"
        }
        title={
          LanguageTranslation("OHMCONNECT_HEADER", language) ??
          "Lower your energy bill"
        }
      />
    </SafeAreaView>
  );
};

export default OhmConnectStepsScreen;
