import React from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
  ImageSourcePropType,
  ScrollView,
} from "react-native";
import FileUpload from "../../../assets/svg/FileArrowUp.svg";
import { styles } from "../styles";
import Button from "../../../components/Button";
import CustomHeader from "screens/Compost/Component/HeaderComponent";
import Colors from "constants/Colors";

interface ImageUploadProps {
  titleText: string;
  onBackPress: () => void;
  onFileUploadPress: () => void;
  OnCTAPress: () => void;
  imageSource?: ImageSourcePropType;
  descriptionText?: string;
  buttonText: string;
  headerstyle?: any;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onBackPress,
  onFileUploadPress,
  OnCTAPress,
  titleText,
  imageSource,
  descriptionText,
  buttonText,
  headerstyle,
}) => {
  return (
    <View style={{ backgroundColor: Colors.white, flex: 1 }}>
      <CustomHeader headerStyle={headerstyle} onBackPress={onBackPress} />
      <ScrollView
        style={{ flexGrow: 1, marginBottom: 100 }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text style={styles.Heading}>{titleText}</Text>
        {descriptionText ? (
          <Text style={styles.description}>{descriptionText}</Text>
        ) : null}
        <View style={styles.boxForImage}>
          {imageSource?.uri ? (
            <Image source={imageSource} style={imageUploadStyle.image} />
          ) : (
            <TouchableOpacity
              style={imageUploadStyle.button}
              onPress={onFileUploadPress}
            >
              <FileUpload />
              <Text style={styles.uploadPhoto}>Upload your Photo</Text>
            </TouchableOpacity>
          )}
        </View>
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
