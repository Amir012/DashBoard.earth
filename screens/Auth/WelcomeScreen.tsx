import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  View,
  Image,
  Alert,
  Text,
  TouchableOpacity,
  BackHandler,
  Platform,
} from 'react-native';
import Header from 'components/Header';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import Button from 'components/Button';
import { TextInput } from 'react-native-paper';
import Typography from 'constants/Typography';
import * as ImagePicker from 'expo-image-picker';
import { ReactNativeFile } from 'apollo-upload-client';
import * as mime from 'react-native-mime-types';
import { useActionSheet } from '@expo/react-native-action-sheet';
import * as ImageManipulator from 'expo-image-manipulator';
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LocationTypeData,
} from 'services/state';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';
import { Camera } from 'expo-camera';
import { useFocusEffect } from '@react-navigation/native';
import { useMutation, useQuery } from '@apollo/client';
import { USER_PROFILE_PICTURE } from 'modules/Auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoadingButton from 'components/LoadinButton';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { CREATE_USER_LOCATION, UPDATE_USER_SETTINGS, USER_LOCATION_TYPE } from 'modules/Actions';
import { LogBox } from 'react-native';
import { styles } from './styles';

interface Props {}

const WelcomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const [image, setImage] = useState(null);
  const [locationTypeId, setLocationTypeId] = useState(null);
  // const locationTypeData = useRecoilValue(LocationTypeData);
  const [apt, setApt] = useState('');
  const { Segment } = useSegment();
  const [zipCode, setZip] = useState('');
  const { showActionSheetWithOptions } = useActionSheet();
  const [uploadingImage, setUploadingImage] = useState(false);
  const [UpdateUserSetting] = useMutation(UPDATE_USER_SETTINGS);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const ParamsList = useRecoilValue(BranchParamsList);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);

  const [Coordinates, setCoordinates] = useState(null);

  const [updatePicture] = useMutation(USER_PROFILE_PICTURE, {
    onCompleted: () => {
      setUploadingImage(false);
    },
  });

  const { data: locationTypeData, loading: locationTypeLoading } = useQuery(USER_LOCATION_TYPE, {
    fetchPolicy: 'network-only',
  });

  useEffect(() => {
    if (!locationTypeLoading && locationTypeData) {
      let typeId = locationTypeData?.userLocationTypes?.nodes?.find(
        (locationType) => locationType?.name === 'home'
      );
      if (typeId) {
        setLocationTypeId(typeId);
      }
    }
  }, [locationTypeData, locationTypeLoading]);

  useEffect(() => {
    LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
  }, []);

  const [userID, setUserId] = React.useState(null);
  const [Id, setId] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      const user_id: any = await AsyncStorage.getItem('USER_ID');
      setUserId(user_id);
      const Id: any = await AsyncStorage.getItem('ID');
      setId(Id);
    })();
  });

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [])
  );

  const updateUserSetting = async () => {
    if (Coordinates) {
      let latitude = Coordinates?.lat;
      let longitude = Coordinates?.lng;
      setUploadingImage(true);
      await createUserLocation({
        variables: {
          location: {
            type: 'Point',
            coordinates: [latitude, longitude],
          },
          userId: userID,
          name: locationTypeId?.name ?? '',
          typeId: locationTypeId?.id,
        },
      });
      await UpdateUserSetting({
        variables: {
          zip: parseInt(zipCode),
          location: {
            type: 'Point',
            coordinates: [latitude, longitude],
          },
          userId: userID,
          id: Id,
        },
      }).then((response) => {
        imageUploading();
      });
    } else {
      Alert.alert('Hold on!', 'You need to select your location first', [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        { text: 'Okay', onPress: () => null },
      ]);
    }
  };

  const imageUploading = () => {
    (async () => {
      {
        image && (await saveImage(image));
      }
      analytics.track('onboarding - address');
      Segment.track('onboarding - address');
      if (ParamsList?.trackId || ParamsList?.actionId) {
        navigation.navigate('ProgramSelection');
      } else {
        navigation.navigate('OnboardingGoal');
      }
    })();
  };

  const saveImage = async (img) => {
    const userId: any = await AsyncStorage.getItem('USER_ID');
    if (userId) {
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
        { resize: { width: 600, height: 600 } },
      ]);
      const files = generateRNFile(manipResult.uri, `picture-${Date.now()}`);
      updatePicture({
        variables: { userId, profilePicture: files },
      })
        .then((response) => {
          setUploadingImage(false);
          if (ParamsList?.trackId || ParamsList?.actionId) {
            navigation.navigate('ProgramSelection');
          } else {
            navigation.navigate('OnboardingGoal');
          }
        })
        .catch((error) => console.log('error : ', error));
    }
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
          } else {
            const result = await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              allowsEditing: true,
              aspect: [4, 3],
              quality: 1,
            });
            setImage(result.uri);
          }
        }
      }
    );
  };

  return (
    <Screen style={styles.welcomeContainer}>
      <SafeAreaView style={styles.welcomeContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.signupScreen}
        >
          <ScrollView style={styles.welcomecSrollView} keyboardShouldPersistTaps="handled">
            <Header
              title={LanguageTranslation('WELCOME', language[0])}
              titleStyle={styles.welcomeHeaderTitle}
              containerStyle={{ marginTop: 55 }}
            />
            {image ? (
              <View style={styles.welcomeImgMainView}>
                <View style={styles.welcomeImgView}>
                  <Image
                    source={{ uri: image }}
                    style={{ width: '100%', height: '100%', borderRadius: 100 }}
                  />
                  <TouchableOpacity
                    onPress={OpenActionSheet}
                    style={{ position: 'absolute', bottom: 10, right: -4 }}
                  >
                    <Image source={require('../../assets/images/addButton.png')} />
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.welcomeImgMainView}>
                <View style={styles.welcomeImgView}>
                  <Text style={[styles.welcomePhotoText, Typography.Label]}>
                    {LanguageTranslation('ADD_PHOTO', language[0])}
                  </Text>
                  <TouchableOpacity
                    onPress={OpenActionSheet}
                    style={{ position: 'absolute', bottom: 10, right: -4 }}
                  >
                    <Image source={require('../../assets/images/addButton.png')} />
                  </TouchableOpacity>
                </View>
              </View>
            )}
            <Text style={[styles.welcomeInfoText, Typography.Bodyregular]}>
              {LanguageTranslation('ONBOARDING_SCREEN_FOUR_DESCRIPTION', language[0])}
            </Text>
            <GooglePlacesAutocomplete
              styles={{
                description: {
                  fontSize: 15,
                  fontFamily: 'Lato_400Regular',
                  lineHeight: 17,
                  color: Colors.primaryGround900,
                },
                separator: {
                  backgroundColor: Colors.iconGray,
                },
                container: {
                  marginTop: 40,
                  width: '91%',
                  borderRadius: 2,
                  marginLeft: 15,
                },
                textInput: {
                  height: 56,
                  borderWidth: 1,
                  justifyContent: 'center',
                  paddingLeft: 16,
                  backgroundColor: Colors.warmNeutralGround,
                  borderColor: Colors.iconGray,
                },
              }}
              disableScroll={false}
              listViewDisplayed={true}
              enablePoweredByContainer={false}
              fetchDetails={true}
              placeholder={LanguageTranslation('STREET_ADDRESS', language[0])}
              onPress={(data, details) => {
                const zipResult = details?.address_components.find((addressComponent) =>
                  addressComponent.types.includes('postal_code')
                )?.short_name;
                const Coords = details?.geometry?.location;
                setCoordinates(Coords);
                if (zipResult) {
                  setZip(zipResult);
                } else {
                  setZip('');
                }
              }}
              textInputProps={{
                clearButtonMode: false,
                onChangeText: (text) => {
                  setCoordinates(null);
                },
              }}
              onFail={(error) => console.log('error : ', error)}
              query={{
                key: 'AIzaSyDSqH7i8R4t4ZRMK21XvyAS5e7TShO7Axc',
                language: 'en',
                types: 'address' || 'geocode' || 'establishment' || '(cities)' || '(regions)',
              }}
            />
            <View style={styles.welcomeRowView}>
              <TextInput
                mode="outlined"
                autoCapitalize="none"
                label={LanguageTranslation('APT', language[0])}
                value={apt}
                outlineColor={Colors.iconGray}
                activeOutlineColor={Colors.boldBlue}
                underlineColor="transparent"
                activeUnderlineColor="transparent"
                underlineColorAndroid="transparent"
                placeholderTextColor={Colors.primaryGround900}
                onChangeText={(text) => setApt(text)}
                style={[styles.welcomeInputApt, Typography.Bodyregular]}
                theme={{
                  colors: {
                    primary: Colors.lightGreen,
                    text: Colors.primaryGround900,
                    background: Colors.warmNeutralGround,
                    placeholder: Colors.iconGray,
                  },
                }}
              />
              <TextInput
                mode="outlined"
                autoCapitalize="none"
                label={LanguageTranslation('ZIP', language[0])}
                value={zipCode}
                outlineColor={Colors.iconGray}
                activeOutlineColor={Colors.boldBlue}
                underlineColor="transparent"
                activeUnderlineColor="transparent"
                underlineColorAndroid="transparent"
                placeholderTextColor={Colors.primaryGround900}
                onChangeText={(text) => setZip(text)}
                style={[styles.welcomeInputZip, Typography.Bodyregular]}
                theme={{
                  colors: {
                    primary: Colors.lightGreen,
                    text: Colors.primaryGround900,
                    background: Colors.warmNeutralGround,
                    placeholder: Colors.iconGray,
                  },
                }}
              />
            </View>
            {/* <Text style={[styles.welcomeInfoTextOne, Typography.Bodyregular]}>
              {LanguageTranslation('ONBOARDING_SCREEN_FOUR_DESCRIPTION_2', language[0])}
            </Text> */}
            {uploadingImage ? (
              <LoadingButton containerStyle={styles.welcomeButton} />
            ) : (
              <Button
                style={styles.welcomeButton}
                type="primary"
                label={LanguageTranslation('NEXT', language[0])}
                onPress={() => updateUserSetting()}
              />
            )}
            <View />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
};
export default WelcomeScreen;
