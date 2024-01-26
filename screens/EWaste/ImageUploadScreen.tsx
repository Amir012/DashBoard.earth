import React from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { EWasteCompletion, LanguageData } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { LanguageTranslation } from "utils/LanguageData";
import ImageUpload from "./components/ImageUpload";
import { Platform } from "react-native";
interface props{
  route?:any;
}
const ImageUploadScreen = ({route}:props) => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation();
  const setEWasteCompletion = useSetRecoilState(EWasteCompletion);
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
      imageSource={{ uri: route?.params?.params?.sourceURL }}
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
