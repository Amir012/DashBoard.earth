import { Alert, View } from 'react-native';
import { Thumbnail } from 'native-base';
import React, { useState } from 'react';
import Screen from 'components/Screen';
import Button from '../../components/Button';
import Header from '../../components/Header';
import { UpdateObjectPicture } from '../../modules/Objects';
import { useMutation } from '@apollo/client';
import { ReactNativeFile } from 'apollo-upload-client';
import * as mime from 'react-native-mime-types';
import * as ImageManipulator from 'expo-image-manipulator';
import { Camera } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useActionSheet } from '@expo/react-native-action-sheet';
import { ActivityIndicator } from 'react-native-paper';
import Colors from '../../constants/Colors';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { styles } from './styles';

export const UpdateUserProfile: React.FC = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const { objectId, profilePicture } = route?.params;
  const { showActionSheetWithOptions } = useActionSheet();
  const [uploadingImage, setUploadingImage] = useState(false);
  const [image, setImage] = useState(profilePicture);

  const [updatePicture] = useMutation(UpdateObjectPicture, {
    onCompleted: () => {
      setUploadingImage(false);
      navigation.navigate('MyDashboard');
    },
  });

  const saveImage = async (img) => {
    const generateRNFile = (uri, name) => {
      return uri
        ? new ReactNativeFile({
            uri,
            type: mime.lookup(uri) || 'image',
            name,
          })
        : null;
    };

    const file = generateRNFile(img, `picture-${Date.now()}`);

    const manipResult = await ImageManipulator.manipulateAsync(img.localUri || file.uri, [
      { resize: { width: 1200, height: 1200 } },
    ]);
    const files = generateRNFile(manipResult.uri, `picture-${Date.now()}`);
    setUploadingImage(true);
    updatePicture({
      variables: { objectPicture: files, objectId },
    });
  };

  const OpenActionSheet = () => {
    const options = [
      `${LanguageTranslation('LIBRARY', language[0])}`,
      `${LanguageTranslation('CAMERA', language[0])}`,
      `${LanguageTranslation('cancel', language[0])}`,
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
          const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (status === 'granted') {
            let result: any = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              allowsEditing: true,
              aspect: [4, 3],
              quality: 1,
            });
            if (result.type === 'image' && !result.cancelled) {
              setImage(result.uri);
            } else {
              setImage(result.uri);
              Alert.alert(JSON.stringify('Invalid Image'));
            }
            await saveImage(result.uri);
          }
        }
        if (buttonIndex === 1) {
          const { status } = await Camera.requestPermissionsAsync();
          if (status !== 'granted') {
            const result = await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              allowsEditing: true,
              aspect: [4, 3],
              quality: 1,
            });
            setImage(result.uri);
            await saveImage(result.uri);
          } else {
            const result = await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              allowsEditing: true,
              aspect: [4, 3],
              quality: 1,
            });
            setImage(result.uri);
            await saveImage(result.uri);
          }
        }
      }
    );
  };

  return (
    <Screen style={{ backgroundColor: Colors.warmNeutralGround }}>
      <View style={{ marginTop: 50 }}>
        <Header
          showBackButton
          titleStyle={styles.headerStyles}
          title={LanguageTranslation('Edit_Photo', language[0])}
        />
      </View>
      <View style={styles.thumbNailContainer}>
        {uploadingImage ? (
          <View style={styles.thumbNail}>
            <ActivityIndicator
              style={{ alignSelf: 'center' }}
              color={Colors.boldBlue}
              size="small"
            />
          </View>
        ) : (
          <Thumbnail
            style={styles.thumbNail}
            width={150}
            height={150}
            source={{
              uri: image,
            }}
          />
        )}
      </View>
      <View style={{ padding: 40 }}>
        <Button
          label={LanguageTranslation('CHANGE_IMAGE', language[0])}
          style={styles.button}
          onPress={OpenActionSheet}
        />
      </View>
    </Screen>
  );
};
