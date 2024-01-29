import React, { useState } from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { EWasteCompletion, LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { LanguageTranslation } from "utils/LanguageData";
import ImageUpload from "./components/ImageUpload";
import { Platform } from "react-native";
import { COMPLETE_ACTION, COMPLETE_USER_ACTION, GET_COMPOST_TRACK_LIST } from "modules/Actions";
import { useMutation } from "@apollo/client";
import moment from "moment";
import { analyticsService } from "services/analytics";
interface props {
  route?: any;
}
const ImageUploadScreen = ({ route }: props) => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(false);
  const setEWasteCompletion = useSetRecoilState(EWasteCompletion);
  const [completeActionItem] = useMutation(COMPLETE_USER_ACTION);
  const [completeUserAction] = useMutation(COMPLETE_ACTION);

  const handleEWasteCompleteion = async () => {
    setLoading(true);
    let d = new Date();
    const orignalDate = moment(d).format("YYYY-MM-DD");
    let substr = orignalDate.substring(0, 10);
    let date = substr.split(":").join("-");

    let locationData = route?.param?.location || {
      type: "Point",
      coordinates: [0, 0],
    };
    await completeActionItem({
      variables: {
        userActionItemId:
          route?.params?.userAction?.userActionItems?.nodes[0]?.id,
        image: route?.param?.file,
        location: locationData,
        DateTime: date,
      },
    }).then(async (item: any) => {
      await completeUserAction({
        variables: {
          userActionId:
            route?.params?.userAction?.id,
          userId: loggedInUserId,
        },
        refetchQueries: [GET_COMPOST_TRACK_LIST],
      }).then(async (item: any) => {
        setEWasteCompletion(true);
        setLoading(false);
        analyticsService.track({
          event: "photo_submitted_ewaste",
          userId: loggedInUserId,
        });
        navigation.reset({
          index: 0,
          routes: [
            {
              name: "CompostRoot",
            },
          ],
        });
      });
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
      loading={loading}
      imageSource={{ uri: Platform.OS==="android"? route?.params?.params?.path :route?.params?.params?.sourceURL }}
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