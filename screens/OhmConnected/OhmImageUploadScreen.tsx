import React, { useState } from "react";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  OhmConnectCompletion,
  LanguageData,
  LoggedInUserId,
  setEnergyBill,
} from "services/state";
import { useNavigation } from "@react-navigation/native";
import { LanguageTranslation } from "utils/LanguageData";
import ImageUpload from "../EWaste/components/ImageUpload";
import { Platform, View } from "react-native";
import ImagePicker from "react-native-image-crop-picker";
import Colors from "constants/Colors";
import {
  COMPLETE_ACTION_WITH_DATE,
  COMPLETE_USER_ACTION,
  INCREMENT_STREAK,
} from "modules/Actions";
import { useMutation } from "@apollo/client";
import moment from "moment";
import { analyticsService } from "services/analytics";
import { GET_USER_ACTION_COUNT } from "modules/Objects";
import { useActionSheet } from "@expo/react-native-action-sheet";
import * as mime from "react-native-mime-types";
import { ReactNativeFile } from "apollo-upload-client";
import * as ImageManipulator from "expo-image-manipulator";
import CompleteionModal from "screens/Tracking/components/CompletionModal";

interface props {
  route?: any;
}

const OhmImageUploadScreen = ({ route }: props) => {
  const getEnergyBillValue = useRecoilValue(setEnergyBill);
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(false);
  const setOhmConnectCompletion = useSetRecoilState(OhmConnectCompletion);
  const [completeActionItem] = useMutation(COMPLETE_USER_ACTION);
  const [completeUserAction] = useMutation(COMPLETE_ACTION_WITH_DATE);
  const languagevalue = useRecoilState(LanguageData);
  const [Image, setImage] = useState(null);
  const [location, setlocation] = useState("");
  const { showActionSheetWithOptions } = useActionSheet();
  const [ImageLoading, setImageLoading] = useState(false);
  const [modal, setModal] = useState(false);

  const handleOhmConnectCompleteion = async () => {
    setLoading(true);
    let d = new Date();
    const orignalDate = moment(d).format("YYYY-MM-DD");
    let substr = orignalDate.substring(0, 10);
    let date = substr.split(":").join("-");

    let locationData = location || {
      type: "Point",
      coordinates: [0, 0],
    };
    try {
      await completeActionItem({
        variables: {
          userActionItemId:
            route?.params?.userAction?.userActionItems?.nodes[0]?.id,
          image: Image,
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
        refetchQueries: [GET_USER_ACTION_COUNT, INCREMENT_STREAK],
      });
    } catch (error) {
      console.log("ImageUploadError completeActionItem", error);
      alert("Something went wrong, please try again");
      setLoading(false);
    }

    setOhmConnectCompletion(true);
    analyticsService.track({
      event: "logged_climate_action",
      eventProperties: {
        action_name:getEnergyBillValue?.name || "E-Waste",
        recurring:getEnergyBillValue?.isRecurring||"false",
        yes_or_no:"Yes",
      },
      userId: loggedInUserId,
    });
    analyticsService.track({
      event: "MVP_nice_work_modal_left",
      userId: loggedInUserId,
      eventProperties: {
        action_name:getEnergyBillValue?.name,
      },
    });
    navigation.replace("TrackingRoot", {
      screen: "Track",
      params: {
        screen: "TrackingHome",
        params: {
          openActionSheet: true,
        },
      },
    });
  };

  const handleImageUpload = async () => {
    analyticsService.track({
      event: "screenshot_submitted_ohmconnect",
      eventProperties: {
        user_action_item_id:
          route?.params?.userAction?.userActionItems?.nodes[0]?.id || "",
      },
      userId: loggedInUserId,
    });
    setImageLoading(true);
    let locationData = {
      type: "Point",
      coordinates: [null, null],
    };
    const options = [
      `${LanguageTranslation("LIBRARY", languagevalue[0])}`,
      `${LanguageTranslation("CAMERA", languagevalue[0])}`,
      `${LanguageTranslation("cancel", languagevalue[0])}`,
    ];
    const cancelButtonIndex = 2;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
      },
      async (buttonIndex) => {
        if (buttonIndex === 0) {
          try {
            const image = await ImagePicker.openPicker({
              width: 300,
              height: 400,
              cropping: false,
              exif: true,
              mediaType: "photo",
            });
            setDataForImage(image, "Library", locationData);
          } catch (error) {
            if (error?.code === "E_PICKER_CANCELLED") {
              setImageLoading(false);
              console.log(error?.Error);
            } else {
              setImageLoading(false);
              alert("Permission denied for library");
              console.error("Error picking image:", error);
            }
          }
        }
        if (buttonIndex === 1) {
          setImageLoading(true);
          try {
            const image = await ImagePicker.openCamera({
              width: 300,
              height: 400,
              cropping: false,
              includeExif: true,
            });
            setDataForImage(image, "Camera", locationData);
          } catch (error) {
            if (error?.code === "E_PICKER_CANCELLED") {
              console.log(error?.Error);
            } else {
              alert("Permission denied for Camera");
              console.error("Error picking image:", error);
            }
            setImageLoading(false);
          }
        } else {
          setImageLoading(false);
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
  const setDataForImage = async (
    result: any,
    comingFrom: any,
    locationData: any
  ) => {
    if (result) {
      let location = locationData || null;
      let latitude, longitude;
      latitude = location?.coordinates[0] || null;
      longitude = location?.coordinates[1] || null;
      let manip;
      if (result?.height <= result?.width) {
        let uri = result?.path;
        if (comingFrom === "Camera") {
          manip = await ImageManipulator.manipulateAsync(uri, [
            { resize: { width: 1080, height: 720 } },
          ]);
        } else if (comingFrom === "Library") {
          if (Platform?.OS === "ios") {
            uri = result?.sourceURL;
          }
          manip = await ImageManipulator.manipulateAsync(uri, [
            { resize: { width: 1080, height: 720 } },
          ]);
        }
      } else {
        let uri = result?.path;
        if (comingFrom === "Camera") {
          manip = await ImageManipulator.manipulateAsync(uri, [
            { resize: { height: 1080, width: 720 } },
          ]);
        } else if (comingFrom === "Library") {
          if (Platform?.OS === "ios") {
            uri = result?.sourceURL;
          }
          manip = await ImageManipulator.manipulateAsync(uri, [
            { resize: { height: 1080, width: 720 } },
          ]);
        }
      }

      const files = generateRNFile(manip?.uri, `picture-${Date.now()}`);
      setlocation({
        type: "Point",
        coordinates: [latitude, longitude],
      });
      setImage(files);
      setImageLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.fff_white }}>
      <ImageUpload
        headerstyle={{
          marginTop: Platform.OS === "ios" ? "15%" : "13%",
          paddingHorizontal: 20,
        }}
        OHMstyle={true}
        onBackPress={() => {
          navigation.goBack();
        }}
        imageSource={{ uri: Image }}
        OnCameraCTA={handleImageUpload}
        buttonText={LanguageTranslation(
          "OHMCONNECT_PHOTO_UPLOAD_CTA",
          language
        )}
        descriptionText={LanguageTranslation(
          "OHMCONNECT_PHOTO_UPLOAD_BODY",
          language
        )}
        titleText={LanguageTranslation(
          "OHMCONNECT_PHOTO_UPLOAD_HEADER",
          language
        )}
        OnCTAPress={() => {
          setModal(true);
        }}
        ImageLoading={ImageLoading}
      />
      <CompleteionModal
        loggedInUserId={loggedInUserId}
        closeEWasteModal={handleOhmConnectCompleteion}
        OHMModal={modal}
        loading={loading}
      />
    </View>
  );
};

export default OhmImageUploadScreen;
