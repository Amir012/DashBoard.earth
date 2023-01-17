import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import Back from 'assets/svg/back.svg';
import ProfilePicture from 'components/ProfilePicture';
import Screen from 'components/Screen';
import * as ImagePicker from 'expo-image-picker';
import { useActionSheet } from '@expo/react-native-action-sheet';
// import { Camera } from 'expo-camera';
import { ReactNativeFile } from 'apollo-upload-client';
import * as mime from 'react-native-mime-types';
import * as ImageManipulator from 'expo-image-manipulator';
import { useMutation } from '@apollo/client';
import {
  CURRENT_USER_DATA,
  USER_PROFILE_PICTURE,
} from '../../modules/Auth';
import { ActivityIndicator } from 'react-native-paper';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { styles } from './styles';

interface Props {
  route: any;
  navigation: any
}

const PhotoUploadScreen: React.FC<Props> = ({ route, navigation }) => {
  const language = useRecoilState(LanguageData);
  const { loggedInUserId } = route.params;
  const data = route?.params?.data?.getCurrentUser;
  const [image, setImage] = useState(data?.profilePicture?.url);
  const [uploadingImage, setUploadingImage] = useState(false);
  const { showActionSheetWithOptions } = useActionSheet();

  // const [updatePicture] = useMutation(USER_PROFILE_PICTURE, {
  //   onCompleted: () => {
  //     setUploadingImage(false);
  //   },
  // });

  // const saveImage = async (img: any) => {
  //   const generateRNFile = (uri: any, name: string) => {
  //     return uri
  //       ? new ReactNativeFile({
  //         uri,
  //         type: mime.lookup(uri) || 'image',
  //         name,
  //       })
  //       : null;
  //   };

  //   const file = generateRNFile(img, `picture-${Date.now()}`);

  //   const manipResult = await ImageManipulator.manipulateAsync(img.localUri || file.uri, [
  //     { resize: { width: 600, height: 600 } },
  //   ]);
  //   const files = generateRNFile(manipResult.uri, `picture-${Date.now()}`);
  //   setUploadingImage(true);
  //   updatePicture({
  //     refetchQueries: [CURRENT_USER_DATA],
  //     variables: { userId: loggedInUserId, profilePicture: files },
  //   });
  // };

  // const OpenActionSheet = () => {
  //   const options = [
  //     `${LanguageTranslation('LIBRARY', language[0])}`,
  //     `${LanguageTranslation('CAMERA', language[0])}`,
  //     `${LanguageTranslation('cancel', language[0])}`,
  //   ];
  //   const destructiveButtonIndex = 0;
  //   const cancelButtonIndex = 2;

  //   showActionSheetWithOptions(
  //     {
  //       options,
  //       cancelButtonIndex,
  //       destructiveButtonIndex,
  //     },
  //     async (buttonIndex) => {
  //       if (buttonIndex === 0) {
  //         const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  //         if (status === 'granted') {
  //           let result: any = await ImagePicker.launchImageLibraryAsync({
  //             mediaTypes: ImagePicker.MediaTypeOptions.All,
  //             allowsEditing: true,
  //             aspect: [4, 3],
  //             quality: 1,
  //           });
  //           if (result.type === 'image' && !result.cancelled) {
  //             setImage(result.uri);
  //           } else {
  //             setImage(result.uri);
  //             Alert.alert(JSON.stringify('Invalid Image'));
  //           }
  //           await saveImage(result.uri);
  //         }
  //       }
  //       if (buttonIndex === 1) {
  //         const { status } = await Camera.requestPermissionsAsync();
  //         if (status !== 'granted') {
  //           const result: any = await ImagePicker.launchCameraAsync({
  //             mediaTypes: ImagePicker.MediaTypeOptions.All,
  //             allowsEditing: true,
  //             aspect: [4, 3],
  //             quality: 1,
  //           });
  //           setImage(result.uri);
  //           await saveImage(result.uri);
  //         } else {
  //           const result: any = await ImagePicker.launchCameraAsync({
  //             mediaTypes: ImagePicker.MediaTypeOptions.All,
  //             allowsEditing: true,
  //             aspect: [4, 3],
  //             quality: 1,
  //           });
  //           setImage(result.uri);
  //           await saveImage(result.uri);
  //         }
  //       }
  //     }
  //   );
  // };
  return (
    <Screen style={styles.container}>
      <View style={styles.header}>
        <View style={styles.back}>
          <TouchableOpacity onPress={() => navigation.navigate('MyDashboard')}>
            <Back width={18} color={Colors.touchResponsiveItems} />
          </TouchableOpacity>
        </View>
        <View style={styles.editContainer}>
          <Text style={styles.edit}>{LanguageTranslation('Edit_Photo', language[0])}</Text>
        </View>
      </View>
      <View style={{ alignItems: 'center' }}>
        {data && (
          <>
            {uploadingImage ? (
              <View style={styles.profile}>
                <ActivityIndicator color={Colors.lowContrastGround800} size="small" />
              </View>
            ) : (
              <ProfilePicture
                Styles={styles.profile}
                displayName={data?.displayName}
                profilePicture={{ url: image }}
              />
            )}
          </>
        )}
      </View>
      <Text style={styles.displayName}>{data?.displayName}</Text>
      <View style={styles.divider} />
      <Button
        // onPress={OpenActionSheet}
        style={styles.change}
        label={LanguageTranslation('CHANGE_IMAGE', language[0])}
      />
    </Screen>
  );
};

export default PhotoUploadScreen;
