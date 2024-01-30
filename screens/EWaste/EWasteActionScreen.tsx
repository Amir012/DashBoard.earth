import React, { useEffect, useState } from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId, compostTrackData, trackingState } from "services/state";
import { useNavigation } from "@react-navigation/native";
import EWasteSteps from "./components/EWasteSteps";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import ImagePicker from "react-native-image-crop-picker";
import { Platform } from "react-native";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { useMutation } from "@apollo/client";
import * as mime from "react-native-mime-types";
import { ReactNativeFile } from "apollo-upload-client";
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
  const languagevalue = useRecoilState(LanguageData);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const navigation = useNavigation<any>();
  const [userActionCreated, setUserActionCreated] = useState(false);
  const compostTrack = useRecoilValue(compostTrackData);
  const [loading, setLoading] = useState(false);
  const { showActionSheetWithOptions } = useActionSheet();
  const [currentUserAction, setCurrentUserAction] = useState();
  const trackingStateData = useRecoilValue(trackingState);
  const setTrackingState = useSetRecoilState(trackingState);

  const [createUserMembershipForComposttrack] = useMutation(ADD_USER_TO_PROGRAM);
  const [createEWasteUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [
      {
        GET_COMPOST_TRACK_LIST,
      },
    ],
  });

  useEffect(() => {
    if (!trackingStateData?.mvpTrackExists) {
      createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
    } else if(trackingStateData?.mvpTrackExists && !userActionCreated) {
      createUserAction();
    }
  }, [trackingStateData])

  const createTrackMembership = async (trackId: any) => {
    createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS, GET_USER_ACTIONS],
    }).then((item) => {
      createUserActionAfterTrack(item);
    });
  };

  const createUserActionAfterTrack = async (item) => {
    const eWasteAction = item?.data?.createUserTrack?.userTrack?.track?.trackActions?.nodes?.find(
      (item: any) => item?.dataTags?.includes("E-waste MVP")
    );

    const result = await createEWasteUserAction({
      variables: {
        trackId: item?.data?.createUserTrack?.userTrack?.track?.id,
        userId: loggedInUserId,
        actionId: eWasteAction?.action?.id,
      },
      refetchQueries: [GET_COMPOST_TRACK_LIST, GET_COMPOST_TRACK, GET_USER_ACTIONS],
    })
    setUserActionCreated(true);
    setTrackingState({
      trackId: item?.data?.createUserTrack?.userTrack?.id,
      actionId:  eWasteAction?.action?.id,
      userActionid: result?.data?.createUserAction?.userAction?.id,
      userActionExists: true,
      userAction: result?.data?.createUserAction?.userAction,
      mvpTrackExists: true
    });

    setCurrentUserAction(result?.data?.createUserAction?.userAction);
  };

  const createUserAction = async () => {
    if (!trackingStateData) {
      return;
    }

    if (
      (!trackingStateData.userActionExists ||
        trackingStateData.userAction?.complete == true) &&
      trackingStateData.trackId &&
      trackingStateData.actionId
      (!trackingStateData.eWasteUserActionExists ||
        trackingStateData.eWasteUserAction?.complete == true) &&
      trackingStateData.mvpTrackId &&
      trackingStateData.eWasteActionId
      !trackingStateData.userActionExists ||
      trackingStateData.userAction?.complete == true
    ) {
      let actionId = trackingStateData.actionId;
      if(!actionId){
       let dataIs = compostTrack?.tracks?.nodes[0]?.trackActions?.nodes?.find(
          (item: any) => item?.dataTags?.includes("E-waste MVP")
        );
        actionId = dataIs?.action?.id
      }

      const result = await createEWasteUserAction({
        variables: {
          trackId: trackingStateData.mvpTrackId,
          userId: loggedInUserId,
          actionId: trackingStateData.actionId,
          actionId: trackingStateData.eWasteActionId,
          actionId: actionId,
        },
        refetchQueries: [GET_COMPOST_TRACK_LIST, GET_COMPOST_TRACK, GET_USER_ACTIONS],
      })
      setUserActionCreated(true);
      setTrackingState({
        trackId: trackingStateData.trackId,
        actionId: "",
        userActionid: result?.data?.createUserAction?.userAction?.id,
        userActionExists: true,
        userAction: result?.data?.createUserAction?.userAction,
        mvpTrackExists: true
      });

      setCurrentUserAction(result?.data?.createUserAction?.userAction);
    } else if (trackingStateData.eWasteUserAction) {
      setCurrentUserAction(trackingStateData.eWasteUserAction);
    }
  };

  const handleNavigation = async () => {
    analyticsService.track({
      event: "clicked_upload_ewaste_screen",
      userId: loggedInUserId,
    });
    setLoading(true);
    let locationData = {
      type: "Point",
      coordinates: [null, null],
    };
    const options = [
      `${LanguageTranslation("LIBRARY", languagevalue[0])}`,
      `${LanguageTranslation("CAMERA", languagevalue[0])}`,
      `${LanguageTranslation("cancel", languagevalue[0])}`,
    ];
    const destructiveButtonIndex = 0;
    const cancelButtonIndex = 2;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      async (buttonIndex) => {
        if (buttonIndex === 0) {
          try {
            const image = await ImagePicker.openPicker({
              width: 300,
              height: 400,
              cropping: false,
              exif: true,
              mediaType: 'photo',
            });
            setDataForImage(image, locationData);
          } catch (error) {
            if (error?.code === "E_PICKER_CANCELLED") {
              setLoading(false);
              console.log(error?.Error);
            } else {
              alert("Permission denied for library");
              console.error("Error picking image:", error);
            }
          }
        }
        if (buttonIndex === 1) {
          setLoading(true);
          try {
            const image = await ImagePicker.openCamera({
              width: 300,
              height: 400,
              cropping: false,
              includeExif: true,
            });
            setDataForImage(image, locationData);
          } catch (error) {
            if (error?.code === "E_PICKER_CANCELLED") {
              setLoading(false);
              console.log(error?.Error);
            } else {
              console.error("Error picking image:", error);
            }
          }
        } else {
          setLoading(false);
        }
      }
    );
  };

  const generateRNFile = (uri: any, name: any) => {
    return uri
      ? new ReactNativeFile({
        uri,
        type: mime.lookup(uri) || "image",
        name,
      })
      : null;
  };

  const setDataForImage = async (result: any, locationData: any) => {
    setLoading(false);
    if (result) {
      let location = locationData || null;
      let latitude, longitude;
      latitude = location?.coordinates[0] || null;
      longitude=location?.coordinates[1] || null;
      const files = generateRNFile(result?.sourceURL, `picture-${Date.now()}`);
      navigation.navigate("ImageUploadScreen", {
        userAction: currentUserAction,
        params: result,
        file: files,
        location: {
          type: "Point",
          coordinates: [latitude, longitude],
        },
      });
    }
  };
  const openFullScreenMap = () => {
    analyticsService.track({
      event: "clicked_map_ewaste",
      userId: loggedInUserId,
    });
    navigation.navigate("FullScreenMap");
  };
  const handleLinkPress = (url) => {
    analyticsService.track({
      event: "clicked_faq_ewaste",
      userId: loggedInUserId,
    });
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'http://' + url;
    }
    navigation.navigate("WebViewEWaste", { url })
  };
  return (
    <EWasteSteps
      headerstyle={{ marginTop: Platform.OS === "ios" ? "15%" : "13%" }}
      onBackPress={() => {
        if(route?.params?.onboardingFlow && userActionCreated){
          navigation.reset({
            index: 0,
            routes: [{ name: "CompostRoot" }],
        })
        }else{
          navigation.goBack();
        }
      }}
      loading={loading}
      headerText={LanguageTranslation("EWASTE_HEADER", language)}
      step1Title={LanguageTranslation("EWASTE_STEP_1", language)}
      step1HeaderTitle={LanguageTranslation("EWASTE_STEP_1_HEADER", language)}
      step1Body={LanguageTranslation("EWASTE_STEP_1_BODY", language)}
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
