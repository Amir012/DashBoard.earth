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
import { locationStyle, styles } from './styles';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageData, LoggedInUserId, UserInfo, UserSavedLocation } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import CustomBackButton from 'screens/youScreen/components/CustomBackButton';
import Input from 'components/Input';
import { ActivityIndicator, TextInput } from 'react-native-paper';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import { useMutation, useQuery } from '@apollo/client';
import {
  CURRENT_USER_DATA,
  GET_USER_ADDRESS,
  UPDATE_USER,
  UPDATE_USER_PROFILE_DATA,
} from 'modules/Auth';
import LoadingButton from 'components/LoadinButton';
import CustomLocationInput from 'screens/Auth/component/CustomLocationInput';
import { UPDATE_USER_ADDRESS } from 'modules/Actions';

interface Props {
  navigation: any
}

const UserAccountDetails: React.FC<Props> = ({ navigation }) => {
  const data = useRecoilValue<any>(UserInfo);
  const language = useRecoilState(LanguageData);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [selectedAddress, setSelectedAddress] = useState<any>();
  const setLocation = useSetRecoilState(UserSavedLocation);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [Coordinates, setCoordinates] = useState<any>(null);
  const [zipCode, setZip] = useState('');
  const [zipError, setZipError] = useState('');
  const [apt, setApt] = useState('');
  const [focus, setFocus] = useState(false);
  const [updateProfileData] = useMutation(UPDATE_USER_PROFILE_DATA);
  const [updateUser] = useMutation(UPDATE_USER);
  const [updateUserAddress] = useMutation(UPDATE_USER_ADDRESS);
  const [userAddressUpdateId, setUserAddressUpdateId] = useState();
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const { data: userData, loading: loadingUserData } = useQuery(
    CURRENT_USER_DATA,
    {
      fetchPolicy: 'network-only',
    }
  );
  const { data: userAddressData, } = useQuery(GET_USER_ADDRESS, {
    variables: { userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (userData && userAddressData) {
      let location = {
        lat: userData?.getCurrentUser?.userSetting?.location?.x,
        lng: userData?.getCurrentUser?.userSetting?.location?.y,
      };
      setCoordinates(location);
      setFirstName(userData?.getCurrentUser?.userSetting?.firstName);
      setLastName(userData?.getCurrentUser?.userSetting?.lastName);
      setEmail(userData?.getCurrentUser?.emailsByOwnerId?.nodes[0]?.email);
      setSelectedAddress(userAddressData?.user?.addressesByOwnerId?.nodes[0]?.addressLine1);
      setUserAddressUpdateId(userAddressData?.user?.addressesByOwnerId?.nodes[0]?.id);
      setZip(userAddressData?.user?.addressesByOwnerId?.nodes[0]?.postcode);
      setApt(userAddressData?.user?.addressesByOwnerId?.nodes[0]?.other);
    }
  }, [userData, loadingUserData, userAddressData]);

  const handleSettingNavigation = () => {
    navigation.goBack();
  };
  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const updateProfile = async () => {
    if (!zipCode) {
      setZipError(LanguageTranslation("ENTER_ADDRESS_INVALID", language[0]))
      return
    }
    setLoading(true);
    await updateUserAddress({
      variables: {
        addressLine1: selectedAddress,
        ownerId: userData?.getCurrentUser?.id,
        postCode: zipCode,
        updateAddressId: userAddressUpdateId,
        other: apt
      }
    });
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
    }).then((response) => {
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
    navigation.goBack();
    setLoading(false);
  };
  const setUserLocation = (data: any, details: any) => {
    setSelectedAddress(data?.description)
    const zipResult = details?.address_components.find(
      (addressComponent: any) =>
        addressComponent.types.includes('postal_code')
    )?.short_name;
    const Coords = details?.geometry?.location;
    setCoordinates(Coords);
    if (zipResult) {
      setZip(zipResult);
      setZipError("")
    } else {
      setZip('');
      setZipError("")
    }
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
                    style={styles.welcomeInputApt}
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
                    style={styles.welcomeInputZip}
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
                {zipError !== "" && <Text style={styles.zipErrorText}>{zipError}</Text>}
                <>
                  {focus ? (
                    <>
                      <CustomLocationInput
                        placeholder={LanguageTranslation('STREET_ADDRESS', language)}
                        onPress={(data: any, details: any) =>
                          setUserLocation(data, details)
                        }
                        style={locationStyle}
                        textInputProps={{
                          clearButtonMode: false,
                          autoFocus: true,
                          onChangeText: (text: any) => { setZip(""), setZipError("") }
                        }}
                      />
                    </>
                  ) : (
                    <Input
                      label={selectedAddress ? selectedAddress : LanguageTranslation('STREET_ADDRESS', language)}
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
