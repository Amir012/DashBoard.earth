import React, { useEffect, useState } from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId, trackingState } from "services/state";
import { useNavigation } from "@react-navigation/native";
import EWasteSteps from "./components/EWasteSteps";
import { useRecoilState, useRecoilValue } from "recoil";
import ImagePicker from "react-native-image-crop-picker";
import { Platform } from "react-native";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { useMutation } from "@apollo/client";
import * as mime from "react-native-mime-types";
import { ReactNativeFile } from "apollo-upload-client";
import {
  CREATE_COMPOST_USER_ACTION,
  GET_COMPOST_TRACK_LIST,
} from "modules/Actions";
import { analyticsService } from "services/analytics";
interface Props {
  route: any;
}

const EWasteActionScreen = ({ route }: Props) => {
  const languagevalue = useRecoilState(LanguageData);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const navigation = useNavigation<any>();
  const [loading, setLoading] = useState(false);
  const { showActionSheetWithOptions } = useActionSheet();
  const [currentUserAction, setCurrentUserAction] = useState();
  const trackingStateData = useRecoilValue(trackingState);

  const [createEWasteUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [
      {
        GET_COMPOST_TRACK_LIST,
      },
    ],
  });

  useEffect(() => {
    createUserAction();
  }, []);

  const createUserAction = async () => {
    if (!trackingStateData) {
      return;
    }

    if (
      (!trackingStateData.eWasteUserActionExists ||
        trackingStateData.eWasteUserAction?.complete == true) &&
      trackingStateData.mvpTrackId &&
      trackingStateData.eWasteActionId
    ) {
      const result = await createEWasteUserAction({
        variables: {
          trackId: trackingStateData.mvpTrackId,
          userId: loggedInUserId,
          actionId: trackingStateData.eWasteActionId,
        },
        refetchQueries: [GET_COMPOST_TRACK_LIST],
      });

      setCurrentUserAction(result?.data?.createUserAction?.userAction);
    } else if (trackingStateData.eWasteUserAction) {
      setCurrentUserAction(trackingStateData.eWasteUserAction);
    }
  };

  const handleNavigation = async () => {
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
    analyticsService.track({
      event: "clicked_upload_ewaste_screen",
      userId: loggedInUserId,
    });
    setLoading(false);
    if (result) {
      let location = locationData || null;
      let latitude, longitude;
      latitude = location?.coordinates[0] || null;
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

  return (
    <EWasteSteps
      headerstyle={{ marginTop: Platform.OS === "ios" ? "15%" : "13%" }}
      onBackPress={() => {
        navigation.goBack();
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
    />
  );
};

export default EWasteActionScreen;
