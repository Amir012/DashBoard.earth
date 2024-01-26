import React, { useEffect, useState } from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import EWasteSteps from "./components/EWasteSteps";
import { useRecoilState, useRecoilValue } from "recoil";
import ImagePicker from "react-native-image-crop-picker";
import { Platform } from "react-native";
import * as Location from "expo-location";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { useMutation } from "@apollo/client";
import * as mime from 'react-native-mime-types';
import { ReactNativeFile } from 'apollo-upload-client';
import {
  CREATE_COMPOST_USER_ACTION,
  GET_COMPOST_TRACK_LIST,
} from "modules/Actions";
interface Props {}

const EWasteActionScreen = ({ route }: Props) => {
  const languagevalue = useRecoilState(LanguageData);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const { showActionSheetWithOptions } = useActionSheet();
  const [userAction, setUserAction] = useState("");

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
    if (route?.params?.trackData?.trackActions?.nodes?.length > 0) {
      const result = route?.params?.trackData?.trackActions?.nodes.find(
        (item) => item?.dataTags && item?.dataTags?.includes("E-waste MVP")
      );
      if (result) {
        if (
          result?.action?.userActions?.nodes?.length <= 0 ||
          result?.action?.userActions?.nodes[0]?.complete === true
        ) {
          await createEWasteUserAction({
            variables: {
              trackId: result?.trackId,
              userId: loggedInUserId,
              actionId: result?.action?.id,
            },
            refetchQueries: [GET_COMPOST_TRACK_LIST],
          }).then((item: any) => {
            setUserAction(item?.data?.createUserAction?.userAction);
          });
        } else {
          setUserAction(result?.action?.userActions?.nodes[0]);
        }
      }
    }
  };

  const handleNavigation = async () => {
    let latitudeValue, longitudeValue, location;
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status === "granted") {
      location = await Location.getCurrentPositionAsync();
    }
    if (location?.coords?.latitude && location?.coords?.longitude) {
      latitudeValue = location?.coords?.latitude;
      longitudeValue = location?.coords?.longitude;
    }
    let locationData = {
      type: "Point",
      coordinates: [latitudeValue, longitudeValue],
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
          setLoading(true);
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
        }
      }
    );
  };

  const generateRNFile = (uri: any, name: any) => {
    return uri
      ? new ReactNativeFile({
        uri,
        type: mime.lookup(uri) || 'image',
        name,
      })
      : null;
  };

  const setDataForImage = async (result: any, locationData: any) => {
    setLoading(false);
    if (result) {
      let location = locationData;
      let latitude, longitude;
      latitude = location?.coordinates[0] || null;
      const files = generateRNFile(result?.sourceURL, `picture-${Date.now()}`);
      navigation.navigate("ImageUploadScreen", {
        userAction: userAction,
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
