import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import Colors from "constants/Colors";
import Button from "components/Button";
import Back from "assets/svg/back.svg";
import ProfilePicture from "components/ProfilePicture";
import Screen from "components/Screen";
import { useActionSheet } from "@expo/react-native-action-sheet";
// @ts-expect-error Could not find a declaration file for module 'apollo-upload-client'. Current @type is empty
import { ReactNativeFile } from "apollo-upload-client";
import * as mime from "react-native-mime-types";
import * as ImageManipulator from "expo-image-manipulator";
import { useMutation } from "@apollo/client";
import { CURRENT_USER_DATA, USER_PROFILE_PICTURE } from "../../modules/Auth";
import { ActivityIndicator } from "react-native-paper";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";
import { styles } from "./styles";
import ImagePicker from "react-native-image-crop-picker";
import { GetCurrentUserQuery } from "graphql/__generated__/apiClient1/graphql";

interface Props {
  route: any;
  navigation: any;
}

const PhotoUploadScreen: React.FC<Props> = ({ route, navigation }) => {
  const language = useRecoilState(LanguageData);
  const { loggedInUserId } = route.params;
  const data = route?.params?.userImpactData
    ?.getCurrentUser as GetCurrentUserQuery["getCurrentUser"];
  const [image, setImage] = useState(data?.profilePicture?.url);
  const [uploadingImage, setUploadingImage] = useState(false);
  const { showActionSheetWithOptions } = useActionSheet();

  const [updatePicture] = useMutation(USER_PROFILE_PICTURE, {
    onCompleted: () => {
      setUploadingImage(false);
    },
    refetchQueries: [{ query: CURRENT_USER_DATA }],
  });

  const saveImage = async (img: any) => {
    const generateRNFile = (uri: any, name: string) => {
      return uri
        ? new ReactNativeFile({
            uri,
            type: mime.lookup(uri) || "image",
            name,
          })
        : null;
    };

    const file = generateRNFile(img, `picture-${Date.now()}`);

    const manipResult = await ImageManipulator.manipulateAsync(
      img.localUri || file.uri,
      [{ resize: { width: 600, height: 600 } }]
    );
    const files = generateRNFile(manipResult.uri, `picture-${Date.now()}`);
    setUploadingImage(true);
    updatePicture({
      refetchQueries: [CURRENT_USER_DATA],
      variables: { userId: loggedInUserId, profilePicture: files },
    });
  };

  const OpenActionSheet = () => {
    const options = [
      `${LanguageTranslation("LIBRARY", language[0]) ?? "Library"}`,
      `${LanguageTranslation("CAMERA", language[0]) ?? "Camera"}`,
      `${LanguageTranslation("cancel", language[0]) ?? "Cancel"}`,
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
              cropping: true,
            });

            setImage(image.path || image.sourceURL);
            await saveImage(image.path || image.sourceURL);
          } catch (error) {
            console.error("Error picking image:", error);
            Alert.alert(JSON.stringify("Invalid Image"));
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
            setImage(image.path || image.sourceURL);
            await saveImage(image.path || image.sourceURL);
          } catch (error) {
            console.error("Error picking image:", error);
          }
        }
      }
    );
  };
  return (
    <Screen style={styles.container}>
      <View style={styles.header}>
        <View style={styles.back}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Back width={18} color={Colors.touchResponsiveItems} />
          </TouchableOpacity>
        </View>
        <View style={styles.editContainer}>
          <Text style={styles.edit}>
            {LanguageTranslation("Edit_Photo", language[0]) ?? "Edit Photo"}
          </Text>
        </View>
      </View>
      <View style={{ alignItems: "center" }}>
        {data && (
          <>
            {uploadingImage ? (
              <View style={styles.profile}>
                <ActivityIndicator
                  color={Colors.lowContrastGround800}
                  size="small"
                />
              </View>
            ) : (
              <ProfilePicture
                Styles={styles.profile}
                displayName={data?.displayName ?? ""}
                profilePicture={{ url: image }}
              />
            )}
          </>
        )}
      </View>
      <Text style={styles.displayName}>{data?.displayName}</Text>
      <View style={styles.divider} />
      <Button
        labelStyle={{ color: "#FFFF" }}
        onPress={OpenActionSheet}
        style={styles.change}
        label={LanguageTranslation("CHANGE_IMAGE", language[0]) ?? "Change"}
      />
    </Screen>
  );
};

export default PhotoUploadScreen;
