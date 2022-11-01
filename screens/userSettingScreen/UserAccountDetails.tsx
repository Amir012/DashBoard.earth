import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { styles } from './styles';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageData, UserInfo, UserSavedLocation } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import CustomBackButton from 'screens/youScreen/components/CustomBackButton';
import Input from 'components/Input';
import { ActivityIndicator, TextInput } from 'react-native-paper';
import Colors from 'constants/Colors';
import * as Location from 'expo-location';
import Button from 'components/Button';
import Typography from 'constants/Typography';
import { useMutation, useQuery } from '@apollo/client';
import {
  CURRENT_USER_DATA,
  UPDATE_USER,
  UPDATE_USER_PROFILE_DATA,
} from 'modules/Auth';
import LoadingButton from 'components/LoadinButton';

const UserAccountDetails: React.FC<Props> = ({ navigation, route }) => {
  const data = useRecoilValue(UserInfo);
  const language = useRecoilState(LanguageData);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [selectedAddress, setSelectedAddress] = useState();
  const setLocation = useSetRecoilState(UserSavedLocation);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [Coordinates, setCoordinates] = useState(null);
  const [zipCode, setZip] = useState('');
  const [apt, setApt] = useState('');
  const [focus, setFocus] = useState(false);

  const { data: userData, loading: loadingUserData } = useQuery(
    CURRENT_USER_DATA,
    {
      fetchPolicy: 'network-only',
    }
  );

  const [updateProfileData] = useMutation(UPDATE_USER_PROFILE_DATA);
  const [updateUser] = useMutation(UPDATE_USER);

  useEffect(() => {
    if (userData) {
      (async () => {
        let keys = {
          latitude: userData?.getCurrentUser?.userSetting?.location?.x,
          longitude: userData?.getCurrentUser?.userSetting?.location?.y,
        };
        const place = await Location.reverseGeocodeAsync(keys);
        setSelectedAddress(
          place[0]?.name + ',' + place[0]?.city + ',' + place[0]?.country
        );
      })();
      let location = {
        lat: userData?.getCurrentUser?.userSetting?.location?.x,
        lng: userData?.getCurrentUser?.userSetting?.location?.y,
      };
      setCoordinates(location);
      setFirstName(userData?.getCurrentUser?.userSetting?.firstName);
      setLastName(userData?.getCurrentUser?.userSetting?.lastName);
      setEmail(userData?.getCurrentUser?.emailsByOwnerId?.nodes[0]?.email);
      setZip(userData?.getCurrentUser?.userSetting?.zip?.toString());
    }
  }, [userData, loadingUserData]);

  const handleSettingNavigation = () => {
    navigation.goBack();
  };
  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const updateProfile = async () => {
    setLoading(true);
    await updateProfileData({
      variables: {
        userSettingId: userData?.getCurrentUser?.userSetting?.id,
        userId: userData?.getCurrentUser?.id,
        lastName,
        firstName,
        zip: parseInt(zipCode) || 0,
        location: {
          type: 'Point',
          coordinates: [Coordinates?.lat, Coordinates?.lng],
        },
      },
    }).then((response)=>{
      let locationData = {
        type: 'Point',
        coordinates: [Coordinates?.lat, Coordinates?.lng],
      };
      setLocation(locationData);
    });
    const displayName = `${firstName} ${lastName?.charAt(0)?.toUpperCase()}`;
    await updateUser({
      variables: {
        displayName,
        userId: userData?.getCurrentUser?.id,
      },
      refetchQueries: [CURRENT_USER_DATA],
    })
      .then((res) => console.log(res, 'Response'))
      .catch((err) => console.log(err, 'Error'));
    navigation.goBack();
    setLoading(false);
  };
  return (
    <View style={styles.resetPasswordMain}>
      <KeyboardAvoidingView
        style={styles.resetPasswordMain}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {loadingUserData ? (
          <ActivityIndicator
            color={Colors.boldGreenGround}
            size='small'
            style={{ flex: 1 }}
          />
        ) : (
          <ScrollView
            style={styles.resetPasswordScroll}
            bounces={false}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps='always'
          >
            <CustomBackButton
              onPress={handleBackNavigation}
              onPressSetting={handleSettingNavigation}
            />
            {userData?.getCurrentUser?.displayName && (
              <Text style={styles.resetPasswordTitle}>{`${LanguageTranslation(
                'HEY',
                language[0]
              )} ${userData?.getCurrentUser?.displayName}`}</Text>
            )}
            <View style={{ flex: 1 }}>
              <ImageBackground
                style={styles.detailBackImg}
                source={require('../../assets/images/YouBackground.png')}
              >
                <Image
                  style={styles.resetPasswordUserProfile}
                  resizeMode='cover'
                  source={
                    data?.getCurrentUser?.profilePicture
                      ? { uri: data?.getCurrentUser?.profilePicture?.url }
                      : require('../../assets/images/confirmation.png')
                  }
                />
                <Input
                  label={'Enter First Name'}
                  inputStyle={styles.inputTwo}
                  value={firstName}
                  onChangeText={(text) => setFirstName(text)}
                  autoFocus
                />
                <Input
                  label={'Enter Last Name'}
                  inputStyle={styles.input}
                  value={lastName}
                  onChangeText={(text) => setLastName(text)}
                />
                <Input
                  right={
                    <TextInput.Icon name={'email'} color={Colors.iconGray} />
                  }
                  label={'Enter Email'}
                  editable={false}
                  inputStyle={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType='email-address'
                  colorProp={"#D3D3D3"}
                  outlineColor={"#D3D3D3"}
                  textColorProp={Colors.suvaGray}
                />
                <View style={styles.InputRowView}>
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
                    style={[styles.welcomeInputApt, Typography.Bodyregular]}
                    theme={{
                      colors: {
                        primary: Colors.lightGreen,
                        text: Colors.primaryGround900,
                        background: Colors.warmNeutralGround,
                        placeholder: Colors.boldBlue,
                      },
                    }}
                  />
                  <TextInput
                    mode='outlined'
                    autoCapitalize='none'
                    label={LanguageTranslation('ZIP', language[0])}
                    value={zipCode === '0' ? '' : zipCode}
                    outlineColor={Colors.iconGray}
                    activeOutlineColor={Colors.boldBlue}
                    underlineColor='transparent'
                    activeUnderlineColor='transparent'
                    underlineColorAndroid='transparent'
                    placeholderTextColor={Colors.primaryGround900}
                    onChangeText={(text) => setZip(text)}
                    style={[styles.welcomeInputZip, Typography.Bodyregular]}
                    theme={{
                      colors: {
                        primary: Colors.lightGreen,
                        text: Colors.primaryGround900,
                        background: Colors.warmNeutralGround,
                        placeholder: Colors.boldBlue,
                      },
                    }}
                  />
                </View>
                <>
                  {focus ? (
                    <GooglePlacesAutocomplete
                      textInputProps={{ value: 'aaa' }}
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
                          marginTop: 10,
                          width: '87%',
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
                      placeholder={
                        selectedAddress ??
                        LanguageTranslation('STREET_ADDRESS', language[0])
                      }
                      onPress={(data, details) => {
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
                        autoFocus: true,
                        clearButtonMode: false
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
                  ) : (
                    <Input
                      label={LanguageTranslation('STREET_ADDRESS', language[0])}
                      inputStyle={styles.input}
                      value={selectedAddress}
                      onFocus={() => setFocus(true)}
                    />
                  )}
                </>
              </ImageBackground>
            </View>
            {loading ? (
              <LoadingButton containerStyle={styles.resetPasswordBtnOne} />
            ) : (
              <Button
                disabled={!lastName || !firstName}
                label={LanguageTranslation('DONE', language[0])}
                style={styles.resetPasswordBtnOne}
                onPress={() => updateProfile()}
              />
            )}
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </View>
  );
};
export default UserAccountDetails;
