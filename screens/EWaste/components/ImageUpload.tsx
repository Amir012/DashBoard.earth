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
import { styles } from "../styles";
import Button from "../../../components/Button";
import CustomHeader from "screens/Tracking/components/HeaderComponent";
import Colors from "constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator } from "react-native-paper";
interface ImageUploadProps {
  titleText: string;
  onBackPress: () => void;
  OnCTAPress: () => void;
  OnCameraCTA: () => void;
  ImageLoading?: any;
  imageSource?: ImageSourcePropType;
  descriptionText?: string;
  buttonText: string;
  headerstyle?: any;
  OHMstyle?:any;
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
  OHMstyle
}) => {
  return (
    <View style={{ backgroundColor: Colors.white, flex: 1 }}>
      <CustomHeader headerStyle={headerstyle} onBackPress={onBackPress} />
      <ScrollView
        style={{ flexGrow: 1, marginBottom: 100 }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text style={OHMstyle?styles.OHMHeading:styles.Heading} numberOfLines={2}>{titleText}</Text>
        {descriptionText ? (
          <Text style={OHMstyle?styles.OHMdescription:styles.description} numberOfLines={3}>
            {descriptionText}
          </Text>
        ) : null}
        {imageSource?.uri ? (
          <View style={styles.boxForImage}>
            <Image source={imageSource?.uri} style={imageUploadStyle.image} resizeMethod="resize"/>
          </View>
        ) : (
          <View style={styles.CameraImage}>
            <ImageBackground
              source={require("../../../assets/images/Camera.png")}
              style={imageUploadStyle.image}
            >
              {ImageLoading ? (
                <ActivityIndicator
                  color={Colors.primaryGround900}
                  size="small"
                  style={{ flex: 1, marginTop: 13, }}
                />
              ) : (
                <TouchableOpacity onPress={OnCameraCTA} style={{ flex: 1 }}>
                  <View
                    style={styles.icon}
                  >
                    <Ionicons name="add-circle" size={35} color="black" />
                  </View>
                </TouchableOpacity>
              )}
            </ImageBackground>
          </View>
        )}
      </ScrollView>
        <Button
          style={[styles.Compost_button]}
          type="primary"
          disabled={!imageSource?.uri}
          labelStyle={styles.buttonTextCompost}
          label={buttonText}
          onPress={OnCTAPress}
          button_compost={true}
        />
    </View>
  );
};

export default ImageUpload;

const imageUploadStyle = StyleSheet.create({
  image: {
    height: "100%",
    width: "100%",
    borderRadius: 15,
  },
  button: { flex: 1, justifyContent: "center", alignItems: "center" },
});
