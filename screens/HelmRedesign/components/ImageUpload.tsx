import React from "react";

import { Ionicons } from "@expo/vector-icons";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { ActivityIndicator } from "react-native-paper";

import Colors from "constants/Colors";
import Typography from "constants/Typography";
import CustomHeader from "screens/Tracking/components/HeaderComponent";
import { ReactNativeFile } from "../utils/generateReactNativeFile";

type ImageUploadProps = {
  titleText: string;
  onBackPress: () => void;
  onCameraCTA: () => void;
  imageLoading?: boolean;
  imageSource?: ReactNativeFile;
  descriptionText?: string;
  headerStyle?: StyleProp<ViewStyle>;
  oHMstyle?: boolean;
};

export function ImageUpload({
  onBackPress,
  onCameraCTA,
  imageLoading,
  titleText,
  imageSource,
  descriptionText,
  headerStyle,
  oHMstyle,
}: ImageUploadProps) {
  return (
    <View style={{ backgroundColor: Colors.white, flex: 1 }}>
      <CustomHeader headerStyle={headerStyle} onBackPress={onBackPress} />
      <ScrollView
        style={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text
          style={
            oHMstyle ? imageUploadStyle.OHMHeading : imageUploadStyle.Heading
          }
          numberOfLines={2}
        >
          {titleText}
        </Text>
        {descriptionText ? (
          <Text
            style={
              oHMstyle
                ? imageUploadStyle.OHMdescription
                : imageUploadStyle.description
            }
            numberOfLines={4}
          >
            {descriptionText}
          </Text>
        ) : null}
        {imageSource?.uri != null ? (
          <View style={imageUploadStyle.boxForImage}>
            <Image
              source={imageSource}
              style={[
                imageUploadStyle.image,
                { borderWidth: 1, borderColor: "#3C3C3C" },
              ]}
              resizeMethod="resize"
            />
          </View>
        ) : (
          <View
            style={
              oHMstyle
                ? imageUploadStyle.OHMCameraImage
                : imageUploadStyle.CameraImage
            }
          >
            <ImageBackground
              source={require("assets/images/HelmCameraIcon.png")}
              style={imageUploadStyle.image}
            >
              {imageLoading ? (
                <ActivityIndicator
                  color={Colors.newGreenColor}
                  size="small"
                  style={{ flex: 1, marginTop: 13 }}
                />
              ) : (
                <TouchableOpacity
                  onPress={onCameraCTA}
                  style={imageUploadStyle.Pressable}
                  accessibilityLabel="take or select a photo from your library"
                >
                  <View style={imageUploadStyle.icon}>
                    <Ionicons
                      name="add-circle"
                      size={35}
                      color={Colors.newGreenColor}
                    />
                  </View>
                </TouchableOpacity>
              )}
            </ImageBackground>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const imageUploadStyle = StyleSheet.create({
  image: {
    height: "100%",
    width: "100%",
    borderRadius: 15,
    borderColor: "#3C3C3C",
  },
  Pressable: {
    flex: 1,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    alignContent: "center",
  },
  button: { flex: 1, justifyContent: "center", alignItems: "center" },
  icon: {
    justifyContent: "center",
    borderRadius: 40,
    marginTop: 13,
    backgroundColor: Colors.impactGreen,
    height: 54,
    width: 54,
    alignItems: "center",
  },
  boxForImage: {
    width: 303,
    height: 303,
    marginTop: "13%",
    backgroundColor: Colors.box_color,
    alignSelf: "center",
    borderRadius: 15,
    borderColor: "#3C3C3C",
  },
  OHMdescription: {
    alignContent: "center",
    marginTop: 22,
    paddingHorizontal: 23,
    width: "90%",
    ...Typography.dropdownText_deading,
  },
  description: {
    textAlign: "left",
    alignContent: "center",
    marginTop: 37,
    width: "80%",
    paddingHorizontal: 23,
    ...Typography.dropdownText_deading,
  },
  Heading: {
    marginTop: 23,
    paddingHorizontal: 23,
    textAlign: "left",
    ...Typography.giloryBold_24_line25,
    color: Colors.black,
  },
  OHMHeading: {
    marginTop: 49,
    paddingHorizontal: 23,
    textAlign: "left",
    ...Typography.giloryBold_24_line25,
    color: Colors.black,
  },
  CameraImage: {
    width: 190,
    height: 149,
    marginTop: "19%",
    alignSelf: "center",
  },
  OHMCameraImage: {
    width: 190,
    height: 149,
    marginTop: "15%",
    alignSelf: "center",
  },
});
