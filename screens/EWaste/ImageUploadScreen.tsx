import React, { useState } from "react";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { EWasteCompletion, LanguageData } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { LanguageTranslation } from "utils/LanguageData";
import ImageUpload from "./components/ImageUpload";
import { useActionSheet } from "@expo/react-native-action-sheet";
import ImagePicker from "react-native-image-crop-picker";
import { Platform } from "react-native";
import * as Location from "expo-location";
const ImageUploadScreen = ({}) => {
  const languagevalue = useRecoilState(LanguageData);
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation();
  const { showActionSheetWithOptions } = useActionSheet();
  const [image, setImage] = useState<string | undefined>();
  const setEWasteCompletion = useSetRecoilState(EWasteCompletion);
  const handleImage = async () => {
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
          try {
            const image = await ImagePicker.openPicker({
              width: 300,
              height: 400,
              cropping: false,
            });

            setImage(image.path || image.sourceURL);
          } catch (error) {
            if (error?.code === "E_PICKER_CANCELLED") {
              console.log(error?.Error);
            } else {
              alert("Permission denied for library");
              console.error("Error picking image:", error);
            }
          }
        }
        if (buttonIndex === 1) {
          try {
            const image = await ImagePicker.openCamera({
              width: 300,
              height: 400,
              cropping: false,
              includeExif: true,
            });
            console.log(image);
            setImage(image.path || image.sourceURL);
            await saveImage(image.path || image.sourceURL);
          } catch (error) {
            console.error("Error picking image:", error);
          }
        }
      }
    );
  };
  const handleEWasteCompleteion = () => {
    setEWasteCompletion(true);
    navigation.reset({
      index: 0,
      routes: [
        {
          name: "CompostRoot",
        },
      ],
    });
  };
  return (
    <ImageUpload
      headerstyle={{
        marginTop: Platform.OS === "ios" ? "15%" : "13%",
        paddingHorizontal: 20,
      }}
      onBackPress={() => {
        navigation.goBack();
      }}
      onFileUploadPress={handleImage}
      imageSource={{ uri: image }}
      buttonText={LanguageTranslation("EWASTE_PHOTO_UPLOAD_CTA", language)}
      descriptionText={LanguageTranslation(
        "EWASTE_PHOTO_UPLOAD_BODY",
        language
      )}
      titleText={LanguageTranslation("EWASTE_PHOTO_UPLOAD_HEADER", language)}
      OnCTAPress={handleEWasteCompleteion}
    />
  );
};

export default ImageUploadScreen;
