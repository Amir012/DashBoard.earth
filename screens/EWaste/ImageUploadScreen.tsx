import React, { useState } from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { EWasteCompletion, LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { LanguageTranslation } from "utils/LanguageData";
import ImageUpload from "./components/ImageUpload";
import { Platform } from "react-native";
import {
  COMPLETE_ACTION_WITH_DATE,
  COMPLETE_USER_ACTION,
  FETCH_STREAK,
  GET_COMPOST_TRACK_LIST,
  INCREMENT_STREAK,
} from "modules/Actions";
import { useMutation } from "@apollo/client";
import moment from "moment";
import { analyticsService } from "services/analytics";
import { GET_USER_ACTION_COUNT } from "modules/Objects";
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
  const [completeUserAction] = useMutation(COMPLETE_ACTION_WITH_DATE);

  const handleEWasteCompleteion = async () => {
    setLoading(true);
    let d = new Date();
    const orignalDate = moment(d).format("YYYY-MM-DD");
    let substr = orignalDate.substring(0, 10);
    let date = substr.split(":").join("-");

    let locationData = route?.params?.location || {
      type: "Point",
      coordinates: [0, 0],
    };
    try {
      await completeActionItem({
        variables: {
          userActionItemId:
            route?.params?.userAction?.userActionItems?.nodes[0]?.id,
          image: route?.params?.file,
          location: locationData,
          DateTime: date,
        },
      });

      let dateIs = moment(new Date()).format("MM/DD/YYYY");
      await completeUserAction({
        variables: {
          userActionId: route?.params?.userAction?.id,
          actionCompleteDate: dateIs,
        },
        refetchQueries: [
          GET_COMPOST_TRACK_LIST,
          GET_USER_ACTION_COUNT,
          INCREMENT_STREAK,
          FETCH_STREAK,
        ],
      });
    } catch (error) {
      console.log("ImageUploadError completeActionItem", error);
      alert("Something went wrong, please try again");
    }

    setEWasteCompletion(true);
    setLoading(false);
    analyticsService.track({
      event: "photo_submitted_ewaste",
      eventProperties: {
        user_action_item_id: route?.params?.userAction?.userActionItems?.nodes[0]?.id||"",
      },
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
      imageSource={{ uri: route?.params?.file?.uri }}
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
