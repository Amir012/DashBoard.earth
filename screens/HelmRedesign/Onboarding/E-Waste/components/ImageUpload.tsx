import React from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
  ImageSourcePropType,
  ScrollView,
  ImageBackground,
} from "react-native";
import CustomHeader from "screens/Tracking/components/HeaderComponent";
import Colors from "constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator } from "react-native-paper";
import Typography from "constants/Typography";
import PrimaryButton from "../../../components/PrimaryButton";
interface ImageUploadProps {
  titleText: string;
  onBackPress: () => void;
  OnCTAPress: () => void;
  OnCameraCTA: () => void;
  ImageLoading?: any;
  imageSource?: any;
  descriptionText?: string;
  buttonText: string;
  headerstyle?: any;
  OHMstyle?: any;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onBackPress,
  OnCTAPress,
  OnCameraCTA,
  ImageLoading,
  titleText,
  imageSource,
  descriptionText,
  buttonText,
  headerstyle,
  OHMstyle,
}) => {
  return (
    <View style={{ backgroundColor: Colors.white, flex: 1 }}>
      <CustomHeader headerStyle={headerstyle} onBackPress={onBackPress} />
      <ScrollView
        style={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text
          style={
            OHMstyle ? imageUploadStyle.OHMHeading : imageUploadStyle.Heading
          }
          numberOfLines={2}
        >
          {titleText}
        </Text>
        {descriptionText ? (
          <Text
            style={
              OHMstyle
                ? imageUploadStyle.OHMdescription
                : imageUploadStyle.description
            }
            numberOfLines={4}
          >
            {descriptionText}
          </Text>
        ) : null}
        {imageSource ||imageSource?.uri ? (
          <View style={imageUploadStyle.boxForImage}>
            <Image
              source={imageSource||imageSource?.uri}
              style={[imageUploadStyle.image,{borderWidth:1,borderColor:"#3C3C3C"}]}
              resizeMethod="resize"
            />
          </View>
        ) : (
          <View style={OHMstyle?imageUploadStyle.OHMCameraImage:imageUploadStyle.CameraImage}>
            <ImageBackground
              source={require("../../../../../assets/images/HelmCameraIcon.png")}
              style={imageUploadStyle.image}
            >
              {ImageLoading ? (
                <ActivityIndicator
                  color={Colors.newGreenColor}
                  size="small"
                  style={{ flex: 1, marginTop: 13 }}
                />
              ) : (
                <TouchableOpacity
                  onPress={OnCameraCTA}
                  style={imageUploadStyle.Pressable}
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
      <View style={{ paddingHorizontal: 20 }}>
        <PrimaryButton
          titleText={buttonText}
          onPress={OnCTAPress}
        />
      </View>
    </View>
  );
};

export default ImageUpload;

const imageUploadStyle = StyleSheet.create({
  image: {
    height: "100%",
    width: "100%",
    borderRadius: 15,
    borderColor:"#3C3C3C"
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
    paddingHorizontal:23,
    width:'90%',
    ...Typography.dropdownText_deading,
  },
  description: {
    textAlign: "left",
    alignContent: "center",
    marginTop: 37,
    width:"80%",
    paddingHorizontal:23,
    ...Typography.dropdownText_deading,
  },
  Heading: {
    marginTop: 23,
    paddingHorizontal:23,
    textAlign: "left",
    ...Typography.giloryBold_24_line25,
    color: Colors.black,
  },
  OHMHeading: {
    marginTop: 49,
    paddingHorizontal:23,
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
