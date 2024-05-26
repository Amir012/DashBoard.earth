import React from "react";

import { useLazyQuery, useMutation } from "@apollo/client";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { StackScreenProps } from "@react-navigation/stack";
import moment from "moment";
import { Platform, View } from "react-native";
import ImagePicker, { Image } from "react-native-image-crop-picker";
import { useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import {
  CompleteUserActionItemMutation,
  CompleteUserActionItemMutationVariables,
  GetUserProgressDetailQuery,
  UpdateUserActionCompostMutation,
  UpdateUserActionCompostMutationVariables,
} from "graphql/__generated__/apiClient2/graphql";
import {
  All_Track_Action,
  COMPLETE_USER_ACTION,
  UPDATE_COMPOST_USER_ACTION,
} from "modules2/Actions";
import { GET_USER_PROGRESS_DETAIL } from "modules2/Avatar";
import { OHMNavigatorParamList } from "navigation/HelmRedesign/types";
import PrimaryButton from "screens/HelmRedesign/components/PrimaryButton";
import {
  ReactNativeFile,
  generateRNFile,
} from "screens/HelmRedesign/utils/generateReactNativeFile";
import { resizeImage } from "screens/HelmRedesign/utils/resizeImage";
import { analyticsService } from "services/analytics";
import { apiClient2 } from "services/api";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { ImageUpload } from "../../components/ImageUpload";

type Props = StackScreenProps<OHMNavigatorParamList, "OhmImageUploadScreen">;

const REWARD = 50;

const LIBRARY = 0;
const CAMERA = 1;
const CANCEL = 2;

export function OhmImageUploadScreen({ route, navigation }: Props) {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = React.useState(false);

  const [completeActionItem] = useMutation<
    CompleteUserActionItemMutation,
    CompleteUserActionItemMutationVariables
  >(COMPLETE_USER_ACTION);
  const [completeUserAction] = useMutation<
    UpdateUserActionCompostMutation,
    UpdateUserActionCompostMutationVariables
  >(UPDATE_COMPOST_USER_ACTION);
  const [getUserProgressImage] = useLazyQuery<GetUserProgressDetailQuery>(
    GET_USER_PROGRESS_DETAIL,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [image, setImage] = React.useState<ReactNativeFile>();
  const { showActionSheetWithOptions } = useActionSheet();
  const [imageLoading, setImageLoading] = React.useState(false);

  const { userActionItemId } = route.params ?? {};

  const handleOhmConnectCompletion = async () => {
    setLoading(true);

    try {
      const actionItem = await completeActionItem({
        variables: {
          userActionItemId,
          file: image,
          complete: true,
        },
        client: apiClient2,
      });

      let dateIs = moment(new Date()).format("MM/DD/YYYY");
      await completeUserAction({
        variables: {
          userActionId:
            actionItem.data?.upsertUserActionAndActionItem.userActionItems?.[0]
              .userActionId,
          actionCompleteDate: dateIs,
          complete: true,
        },
        client: apiClient2,
        refetchQueries: [All_Track_Action, GET_USER_PROGRESS_DETAIL],
      });
    } catch (error) {
      console.log("ImageUploadError completeActionItem", error);
      alert("Something went wrong, please try again");
    }

    analyticsService.track({
      event: "logged_climate_action",
      eventProperties: {
        action_name: "Ohm connect",
        recurring: "false",
        action_reward_amount: REWARD,
        yes_or_no: "Yes",
        weekly_prize: LanguageTranslation(
          "REWARDS_PRIZE_DESCRIPTION",
          language
        ),
      },
      userId: loggedInUserId,
    });

    if (loggedInUserId != null && loggedInUserId != "") {
      analyticsService.setCioUserProfile(loggedInUserId, {
        user_sprout_count: REWARD,
      });
    }

    analyticsService.setMixpanelUserProfile({
      user_sprout_count: REWARD,
    });

    setLoading(false);

    const { data } = await getUserProgressImage({
      client: apiClient2,
    });
    const imageUrl = data?.getUserProgressDetail?.progressImage?.url ?? null;

    console.log("reset");
    const rootNavigation = navigation.getParent();
    rootNavigation?.reset({
      index: 1,
      routes: [
        { name: 'BottomNavigation' },
        {
          name: 'NiceWorkModal',
          params:{
            heading: "Nice work!",
            count: REWARD,
            prizeCardTitle:
              LanguageTranslation("PRIZE_BOX_HEADER", language) ??
              "This Week's PRIZE",
            prizeCardDescription: LanguageTranslation(
              "PRIZE_BOX_DESCRIPTION",
              language
            ),
            buttonText: "Continue",
            imageUrl,
          },
        },
      ],
    });
  };
  
  const setDataForImage = async (
    result: Image,
    comingFrom: "Camera" | "Library"
  ) => {
    const manip = await resizeImage(result, 1080, 720, comingFrom);

    const files = generateRNFile(manip?.uri, `picture-${Date.now()}`);
    setImage(files);
  };

  const handleImageUpload = async () => {
    setImageLoading(true);

    try {
      analyticsService.track({
        event: "screenshot_submitted_ohmconnect",
        eventProperties: {
          user_action_item_id: userActionItemId || "",
        },
        userId: loggedInUserId,
      });
    } catch (error: any) {
      console.error("Error recording camera usage", error);
    }

    const options = [
      `${LanguageTranslation("LIBRARY", language)}`,
      `${LanguageTranslation("CAMERA", language)}`,
      `${LanguageTranslation("cancel", language)}`,
    ];

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex: CANCEL,
      },
      async (buttonIndex) => {
        try {
          if (buttonIndex === CAMERA) {
            const image = await ImagePicker.openCamera({
              width: 300,
              height: 400,
              cropping: false,
              includeExif: true,
            });
            setDataForImage(image, "Camera");
          }

          if (buttonIndex === LIBRARY) {
            const image = await ImagePicker.openPicker({
              width: 300,
              height: 400,
              cropping: false,
              exif: true,
              mediaType: "photo",
            });
            setDataForImage(image, "Library");
          }
        } catch (error: any) {
          if (error?.code === "E_PICKER_CANCELLED") {
            console.log(error?.Error);
          } else {
            alert("Permission denied");
            console.error("Error picking image:", error);
          }
        } finally {
          setImageLoading(false);
        }
      }
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.fff_white }}>
      <ImageUpload
        headerStyle={{
          marginTop: Platform.OS === "ios" ? "15%" : "13%",
          paddingHorizontal: 20,
        }}
        oHMstyle={true}
        onBackPress={() => {
          navigation.goBack();
        }}
        imageSource={image}
        onCameraCTA={handleImageUpload}
        descriptionText={LanguageTranslation(
          "OHMCONNECT_PHOTO_UPLOAD_BODY",
          language
        )}
        titleText={LanguageTranslation(
          "OHMCONNECT_PHOTO_UPLOAD_HEADER",
          language
        )}
        imageLoading={imageLoading}
      />
      <View style={{ paddingHorizontal: 20 }}>
        <PrimaryButton
          loading={loading}
          titleText={
            LanguageTranslation("OHMCONNECT_PHOTO_UPLOAD_CTA", language) ??
            "Upload and verify"
          }
          onPress={handleOhmConnectCompletion}
          disable={image?.uri == null}
        />
      </View>
    </View>
  );
}
