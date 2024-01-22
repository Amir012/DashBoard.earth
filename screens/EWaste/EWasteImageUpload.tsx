import React, { useState } from "react";
import { Alert, View } from "react-native";
import { useRecoilState, useRecoilValue } from "recoil";
import { LanguageData } from "services/state"
import CustomHeader from "../Beta/Component/HeaderComponent";
import { useNavigation } from "@react-navigation/native";
import { LanguageTranslation } from "utils/LanguageData";
import {styles} from "./styles";
import Button from "../../components/Button";
import ImageUploadComponent from "./components/ImageUploadComponent";
import { useActionSheet } from "@expo/react-native-action-sheet";
import ImagePicker from "react-native-image-crop-picker";
const ImageUploadScreen = ({}) => {
  const languagevalue = useRecoilState(LanguageData);
    const language = useRecoilValue(LanguageData);
    const navigation=useNavigation();
    const { showActionSheetWithOptions } = useActionSheet();
    const [image, setImage] = useState(null);
    
    const handleImage = () => {
      const options = [
        `${LanguageTranslation("LIBRARY", languagevalue[0])}`,
        `${LanguageTranslation("CAMERA", languagevalue[0])}`,
        `${LanguageTranslation("cancel", languagevalue[0])}`,
      ];
      const destructiveButtonIndex = 0;
      const cancelButtonIndex = 2;
  
      showActionSheetWithOptions(
        {
          options,
          cancelButtonIndex,
          destructiveButtonIndex,
        },
        async (buttonIndex) => {
          if (buttonIndex === 0) {
            try {
              const image = await ImagePicker.openPicker({
                width: 300,
                height: 400,
                cropping: false,
              });   
          
              setImage(image.path || image.sourceURL);
          
            } catch (error) {
              alert("Permission denied for library");
              console.error('Error picking image:', error);
            }
          };
          if (buttonIndex === 1) {
            try{
            const image = await ImagePicker.openCamera({
              width: 300,
              height: 400,
              cropping: false,
              includeExif:true,
            });
              console.log(image)
              setImage(image.path || image.sourceURL);
              await saveImage(image.path || image.sourceURL);
          
            } catch (error) {
             
              console.error('Error picking image:', error);
              
            }
          }
        }
      );
    };
  return (
    <View style={{flex:1}}>
    <CustomHeader
        onBackPress={() => {
          navigation.goBack();
        }}
      />
      <ImageUploadComponent
        onPress={handleImage}
        image={image}
        des={LanguageTranslation("EWASTE_PHOTO_UPLOAD_BODY",language)}
        heading={LanguageTranslation("EWASTE_PHOTO_UPLOAD_HEADER",language)}
        />
      <Button
        style={[styles.Compost_button]}
        type="primary"
        disabled={!image}
        labelStyle={styles.buttonTextCompost}
        label={LanguageTranslation("EWASTE_PHOTO_UPLOAD_CTA",language)}
        onPress={()=>{}}
        button_compost={true}
      />
    </View>
  );
};


export default ImageUploadScreen;
