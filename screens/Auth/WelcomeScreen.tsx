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
import { FontAwesome } from '@expo/vector-icons';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import { TextInput } from 'react-native-paper';
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LocationTypeData,
} from 'services/state';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';
import { useFocusEffect } from '@react-navigation/native';
import { useLazyQuery, useMutation, useQuery } from '@apollo/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoadingButton from 'components/LoadinButton';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import {
  CREATE_USER_LOCATION,
  UPDATE_USER_SETTINGS,
  USER_LOCATION_TYPE,
} from 'modules/Actions';
import { LogBox } from 'react-native';
import { styles } from './styles';
import { CURRENT_USER_DATA, GET_ZIP_CODES } from 'modules/Auth';
import { GET_SINGLE_TRACK_NAME } from 'modules/Program';

interface Props {}

const WelcomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const [locationTypeId, setLocationTypeId] = useState(null);
  const [apt, setApt] = useState('');
  const { Segment } = useSegment();
  const [zipCode, setZip] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [UpdateUserSetting] = useMutation(UPDATE_USER_SETTINGS);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const ParamsList = useRecoilValue(BranchParamsList);
  const [Coordinates, setCoordinates] = useState(null);
  const [description, setDescription] = useState('');
  const [cityName, setCityName] = useState('');
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);

  const { data: locationTypeData, loading: locationTypeLoading } = useQuery(
    USER_LOCATION_TYPE,
    {
      fetchPolicy: 'network-only',
    }
  );

  const { data: userData, loading: userDataLoading } = useQuery(
    CURRENT_USER_DATA,
    {
      fetchPolicy: 'network-only',
    }
  );

  const [getTrackName, { data: singleTrackdata }] = useLazyQuery(
    GET_SINGLE_TRACK_NAME,
    {
      fetchPolicy: 'no-cache',
    }
  );

  const { data: zipCodeData } = useQuery(GET_ZIP_CODES, {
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
  const [userAddress, setUserAddress] = React.useState(null);
  const [Id, setId] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      const user_id: any = await AsyncStorage.getItem('USER_ID');
      const userAddress: any = await AsyncStorage.getItem('ADDRESS');
      setUserAddress(userAddress);
      setUserId(user_id);
    })();
  });

  useEffect(() => {
    if (userData) {
      setId(userData?.getCurrentUser?.userSetting?.id);
    }
  }, [userData]);

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      (async () => {
        let trackIdIS = ParamsList?.trackId;
        if (trackIdIS) {
          await getTrackName({ variables: { trackId: trackIdIS } });
        }
      })();
    }
  }, [ParamsList]);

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
    const ZipData = zipCodeData?.zipCodes?.nodes?.find(
      (item) => parseInt(zipCode) === item?.zip
    );
    (async () => {
      analytics.track('onboarding - address');
      Segment.track('onboarding - address');
      if (ZipData) {
        if (ParamsList?.trackId || ParamsList?.actionId) {
          analytics.track(
            'deep linking - taken through onboarding to path preview',
            {
              trackName: singleTrackdata?.track?.name,
            }
          );
          Segment.trackWithProperties(
            'deep linking - taken through onboarding to path preview',
            {
              trackName: singleTrackdata?.track?.name,
            }
          );
          navigation.navigate('ProgramSelection');
        } else {
          navigation.navigate('OnboardingGoal');
        }
        await AsyncStorage.setItem('ADDRESS', 'true');
      } else {
        navigation.navigate('OnboardingCityScreen', {
          description:cityName,
          previousScreen: 'WelcomeScreen',
        });
      }
      setUploadingImage(false);
    })();
  };

  const handleGoBack = () => {
    if(!userAddress){
      navigation.navigate('Onboarding1')
    }
  };

  const handleNonResident = () => {
    navigation.navigate('OnboardingCityScreen', { key: 'NonLA' });
  };

  return (
    <View style={styles.LaAddressMain}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.LaAddressMain}
      >
        <View style={styles.LaAddressScroll}>
          <View style={{position:'absolute',bottom:0, justifyContent:'center', alignSelf:'center'}}>
            <Image
              source={require('../../assets/images/addressFrame.png')}
              style={[styles.LaAddressImg]}
            />
            {uploadingImage ? (
              <LoadingButton containerStyle={styles.LaAddressBtn} />
            ) : (
              <Button
                style={styles.LaAddressBtn}
                type='primary'
                label={LanguageTranslation('NEXT', language[0])}
                onPress={() => updateUserSetting()}
              />
            )}
          </View>
          <View>
            <TouchableOpacity
              style={styles.LaAddressBackButton}
              onPress={handleGoBack}
            >
              <FontAwesome
                name='angle-left'
                size={32}
                color={Colors.primaryGround900}
              />
            </TouchableOpacity>
            <Text style={styles.LaAddressTitle}>
              {LanguageTranslation('ENTER_ADDRESS', language[0])}
            </Text>
            <Text style={styles.LaAddressDes}>
              {LanguageTranslation('ENTER_ADDRESS_SUB_TITLE', language[0])}
            </Text>
            <View style={styles.LaAddressRowView}>
              <TextInput
                mode='outlined'
                autoCapitalize='none'
                label={LanguageTranslation('APT', language[0])}
                value={apt}
                outlineColor={Colors.iconGray}
                activeOutlineColor={Colors.boldBlue}
                underlineColor='transparent'
                activeUnderlineColor='transparent'
                underlineColorAndroid='transparent'
                placeholderTextColor={Colors.primaryGround900}
                onChangeText={(text) => setApt(text)}
                style={styles.LaAddressInputApt}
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
                mode='outlined'
                autoCapitalize='none'
                label={LanguageTranslation('ZIP', language[0])}
                value={zipCode}
                outlineColor={Colors.iconGray}
                activeOutlineColor={Colors.boldBlue}
                underlineColor='transparent'
                activeUnderlineColor='transparent'
                underlineColorAndroid='transparent'
                placeholderTextColor={Colors.primaryGround900}
                onChangeText={(text) => setZip(text)}
                style={styles.LaAddressInputZip}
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
            <TouchableOpacity
              onPress={handleNonResident}
            >
            <Text style={styles.LaAddressSubTitle}>
              {LanguageTranslation('NOT_AN_LA_RESIDENT', language[0])}
            </Text>
          </TouchableOpacity>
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
                  marginTop: 205,
                  width: '88%',
                  position:'absolute',
                  alignSelf: 'center',
                  borderRadius: 2,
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
                setDescription(data?.description);
                setCityName(data?.structured_formatting?.secondary_text);
                const zipResult = details?.address_components.find(
                  (addressComponent) =>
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
                types:
                  'address' ||
                  'geocode' ||
                  'establishment' ||
                  '(cities)' ||
                  '(regions)',
              }}
            />
            <View />
          </View>
          </View>
      </KeyboardAvoidingView>
    </View>
  );
};
export default WelcomeScreen;
