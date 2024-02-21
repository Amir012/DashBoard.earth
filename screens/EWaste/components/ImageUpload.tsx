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
import { styles } from "../styles";
import Button from "../../../components/Button";
import CustomHeader from "screens/Compost/Component/HeaderComponent";
import Colors from "constants/Colors";
import LoadingButton from "components/LoadinButton";

interface ImageUploadProps {
  titleText: string;
  onBackPress: () => void;
  OnCTAPress: () => void;
  OnCameraCTA:() => void;
  imageSource?: ImageSourcePropType;
  descriptionText?: string;
  buttonText: string;
  headerstyle?: any;
  loading?: any;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onBackPress,
  OnCTAPress,
  OnCameraCTA,
  titleText,
  imageSource,
  descriptionText,
  buttonText,
  headerstyle,
  loading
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
          <Text style={styles.description} numberOfLines={3}>{descriptionText}</Text>
        ) : null}
       {imageSource?.uri? (<View style={styles.boxForImage}>
            <Image source={imageSource?.uri} style={imageUploadStyle.image} />
        </View>):
       ( <View style={styles.CameraImage}>
        <TouchableOpacity onPress={OnCameraCTA}>
        <Image source={require("../../../assets/images/Camera.png")} style={imageUploadStyle.image} />
        </TouchableOpacity>
         </View>)}
      </ScrollView>
      {loading ?
      <LoadingButton containerStyle={styles.Compost_button} />
      :
      <Button
        style={[styles.Compost_button]}
        type="primary"
        disabled={!imageSource?.uri}
        labelStyle={styles.buttonTextCompost}
        label={buttonText}
        onPress={OnCTAPress}
        button_compost={true}
      />}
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
