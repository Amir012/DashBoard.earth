import React from "react";
import { View, TouchableOpacity, Text, Image } from "react-native";
import FileUpload from "../../../assets/svg/FileArrowUp.svg";
import { styles } from "../styles";

interface ImageUploadComponentProps {
  heading?: string;
  onPress: () => void;
  image?: any;
  des?: string;
}

const ImageUploadComponent: React.FC<ImageUploadComponentProps> = ({
  onPress,
  heading,
  image,
  des,
}) => {
  return (
    <View>
      <Text style={styles.Heading}>{heading}</Text>
      {image ? <Text style={styles.description}>{des}</Text> : null}
      <View style={styles.boxForImage}>
        {image ? (
          <Image
            source={{ uri: image }}
            style={{ height: "100%", width: "100%", borderRadius: 15 }}
          />
        ) : (
          <TouchableOpacity
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
            onPress={onPress}
          >
            <FileUpload />
            <Text style={styles.uploadPhoto}>Upload your Photo</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default ImageUploadComponent;
