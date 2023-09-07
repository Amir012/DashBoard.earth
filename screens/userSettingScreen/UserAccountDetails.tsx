import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as Location from "expo-location";
import { locationStyle, styles } from "./styles";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LoggedInUserId,
  UserInfo,
  UserSavedLocation,
  UserSavedLocationWithBound,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import Input from "components/Input";
import { ActivityIndicator, TextInput } from "react-native-paper";
import Colors from "constants/Colors";
import Button from "components/Button";
import { useMutation, useQuery } from "@apollo/client";
import {
  Create_New_Backend_user,
  CURRENT_USER_DATA,
  GET_USER_ADDRESS,
  UPDATE_USER,
  UPDATE_USER_PROFILE_DATA,
} from "modules/Auth";
import LoadingButton from "components/LoadinButton";
import CustomLocationInput from "screens/Auth/component/CustomLocationInput";
import {
  CREATE_USER_ADDRESS,
  UPDATE_USER_ADDRESS,
  UPDATE_USER_ADDRESS_CITY_STATE,
} from "modules/Actions";
import { GET_PROGRAM_TRACKS } from "modules/Program";
import { apiClient2 } from "services/api";

interface Props {
  navigation: any;
}

const UserAccountDetails: React.FC<Props> = ({ navigation }) => {
  const data = useRecoilValue<any>(UserInfo);
  const language = useRecoilState(LanguageData);
  const [screenLoading, setScreenLoading] = useState(true);
  const [charactertistic_new] = useMutation(
    Create_New_Backend_user,{
      client:apiClient2
    }
  );
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [selectedAddress, setSelectedAddress] = useState<any>(undefined);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [Coordinates, setCoordinates] = useState<any>(null);
  const [zipCode, setZip] = useState("");
  const [zipError, setZipError] = useState("");
  const [apt, setApt] = useState("");
  const [focus, setFocus] = useState(false);
  const [stateName, setStateName] = useState("");
  const [cityNameIs, setCityNameIs] = useState("");
  const [countyProvince, setCountyProvince] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [addressLine3, setAddressLine3] = useState("");
  const [updateProfileData] = useMutation(UPDATE_USER_PROFILE_DATA);
  const [updateUser] = useMutation(UPDATE_USER);
  const [updateUserAddress] = useMutation(UPDATE_USER_ADDRESS_CITY_STATE);
  const [createUserAddress] = useMutation(CREATE_USER_ADDRESS);
  const [userAddressUpdateId, setUserAddressUpdateId] = useState();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
    console.log(loggedInUserId)
  const userSavedLocationWithBound = useRecoilValue<any>(
    UserSavedLocationWithBound
  );
  const {
    data: userData,
    error: userError,
    loading: loadingUserData,
  } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  const {
    loading: userAddressLoading,
    data: userAddressData,
    error: UserAddress,
  } = useQuery(GET_USER_ADDRESS, {
    variables: { userId: loggedInUserId },
    fetchPolicy: "network-only",
  });
  const createUserAddressFun = async () => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        let keys = {
          latitude: userData?.getCurrentUser?.userSetting?.location?.x,
          longitude: userData?.getCurrentUser?.userSetting?.location?.y,
        };
        const place = await Location.reverseGeocodeAsync(keys);
        let addressLineOne =
          place[0]?.name + "," + place[0]?.city + "," + place[0]?.country;
        await createUserAddress({
          variables: {
            addressLine3: addressLine3,
            county: countyProvince,
            city: cityNameIs,
            state: stateName,
            ownerId: loggedInUserId,
            postCode: userData?.getCurrentUser?.userSetting?.zip?.toString(),
            addressLine1: addressLine1 === "" ? addressLineOne : addressLine1,
            other: apt,
          },
          refetchQueries: [GET_USER_ADDRESS],
        });
        getCityName(
          userData?.getCurrentUser?.userSetting?.location?.x,
          userData?.getCurrentUser?.userSetting?.location?.y
        );
      }
    })();
  };

  const getCityName = async (lat: any, lng: any) => {
    await fetch(
      "https://maps.googleapis.com/maps/api/geocode/json?address=" +
        lat +
        "," +
        lng +
        "&key=AIzaSyAUyfI0da05cjaZ6B5zusJ9eqs00AIfakw"
    )
      .then((response) => response.json())
      .then((responseJson) => {
        let state = responseJson?.results[0]?.address_components?.filter(
          (x: any) =>
            x?.types?.filter((t: any) => t == "administrative_area_level_1")
              .length > 0
        )[0]?.short_name;
        let city = responseJson?.results[0]?.address_components?.filter(
          (x: any) => x?.types?.filter((t: any) => t == "locality").length > 0
        )[0]?.short_name;
        let county = responseJson?.results[0]?.address_components?.filter(
          (x: any) =>
            x?.types?.filter((t: any) => t == "administrative_area_level_2")
              .length > 0
        )[0]?.short_name;
        let address1 = "";
        if (
          responseJson?.results[0]?.address_components?.filter(
            (x: any) =>
              x?.types?.filter(
                (t: any) => t == "street_number" || t == "premise"
              ).length > 0
          )[0]?.short_name
        ) {
          address1 = responseJson?.results[0]?.address_components?.filter(
            (x: any) =>
              x?.types?.filter(
                (t: any) => t == "street_number" || t == "premise"
              ).length > 0
          )[0]?.short_name;
        } else {
          address1 = responseJson?.results[1]?.address_components?.filter(
            (x: any) =>
              x?.types?.filter(
                (t: any) => t == "street_number" || t == "premise"
              ).length > 0
          )[0]?.short_name;
        }

        if (
          responseJson?.results[0]?.address_components.filter(
            (x: any) =>
              x?.types?.filter(
                (t: any) => t == "route" || t == "sublocality_level_2"
              ).length > 0
          )[0]?.short_name
        ) {
          address1 =
            address1 +
            " " +
            responseJson?.results[0]?.address_components.filter(
              (x: any) =>
                x?.types?.filter(
                  (t: any) => t == "route" || t == "sublocality_level_2"
                ).length > 0
            )[0]?.short_name;
        } else {
          address1 =
            address1 +
            " " +
            responseJson?.results[1]?.address_components.filter(
              (x: any) =>
                x?.types?.filter(
                  (t: any) => t == "route" || t == "sublocality_level_2"
                ).length > 0
            )[0]?.short_name;
        }
        let address3 =
          responseJson?.results[0]?.address_components?.filter(
            (x: any) =>
              x?.types?.filter((t: any) => t == "neighborhood").length > 0
          )[0]?.short_name ||
          responseJson?.results[1]?.address_components?.filter(
            (x: any) =>
              x?.types?.filter((t: any) => t == "neighborhood").length > 0
          )[0]?.short_name;

        setAddressLine1(address1 || "");
        setAddressLine2("");
        setAddressLine3(address3 || "");
        setCountyProvince(county || "");
        setStateName(state || "");
        setCityNameIs(city || "");
      });
  };

  useEffect(() => {
    if (userData && userAddressData && !userAddressLoading) {
      setFirstName(userData?.getCurrentUser?.userSetting?.firstName);
      setLastName(userData?.getCurrentUser?.userSetting?.lastName);
      setEmail(userData?.getCurrentUser?.emailsByOwnerId?.nodes[0]?.email);
      if (userAddressData?.user?.addressesByOwnerId?.nodes?.length > 0) {
        let location = {
          lat: userData?.getCurrentUser?.userSetting?.location?.x,
          lng: userData?.getCurrentUser?.userSetting?.location?.y,
        };
        setCoordinates(location);
        setSelectedAddress(
          userAddressData?.user?.addressesByOwnerId?.nodes[0]?.addressLine1 +
            "," +
            userAddressData?.user?.addressesByOwnerId?.nodes[0]
              ?.countyProvince +
            "," +
            userAddressData?.user?.addressesByOwnerId?.nodes[0]?.state
        );
        setUserAddressUpdateId(
          userAddressData?.user?.addressesByOwnerId?.nodes[0]?.id
        );
        setZip(userAddressData?.user?.addressesByOwnerId?.nodes[0]?.postcode);
        setApt(userAddressData?.user?.addressesByOwnerId?.nodes[0]?.other);
        getCityName(
          userData?.getCurrentUser?.userSetting?.location?.x,
          userData?.getCurrentUser?.userSetting?.location?.y
        );
        setScreenLoading(false);
      }
    }
  }, [userData, loadingUserData, userAddressData, userAddressLoading]);

  const handleSettingNavigation = () => {
    navigation.goBack();
  };
  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const updateProfile = async () => {
    if (!zipCode) {
      setZipError(LanguageTranslation("ENTER_ADDRESS_INVALID", language[0]));
      return;
    }
    setLoading(true);

    if (userAddressData?.user?.addressesByOwnerId?.nodes?.length > 0) {
      await updateUserAddress({
        variables: {
          addressLine3: addressLine3 || "",
          county: countyProvince || "",
          city: cityNameIs || "",
          state: stateName || "",
          addressLine1: addressLine1 === "" ? selectedAddress : addressLine1,
          ownerId: userData?.getCurrentUser?.id,
          postCode: zipCode || "",
          updateAddressId: userAddressUpdateId,
          other: apt || "",
        },
        refetchQueries: [GET_PROGRAM_TRACKS],
      });
    } else {
      await createUserAddress({
        variables: {
          addressLine3: addressLine3,
          county: countyProvince,
          city: cityNameIs,
          state: stateName,
          ownerId: loggedInUserId,
          postCode: userData?.getCurrentUser?.userSetting?.zip?.toString(),
          addressLine1: addressLine1 === "" ? selectedAddress : addressLine1,
          other: apt,
        },
        refetchQueries: [GET_USER_ADDRESS],
      });
    }
    alert(userData?.getCurrentAccessToken?.userSetting?.id)
    const settingId=userData?.getCurrentUser?.userSetting?.id;
    alert(settingId)
    await charactertistic_new({
      variables: {
        userSettingId: settingId,
        userId:userData?.getCurrentUser?.id,
        firstName:firstName,
        lastName:lastName,
        displayName:lastName
       },
    }).then((res)=>{
        alert(JSON.stringify(res)+'Hello')
    }).catch((error)=>{alert(JSON?.stringify(error))});
    await updateProfileData({
      variables: {
        userSettingId: userData?.getCurrentUser?.userSetting?.id,
        userId: userData?.getCurrentUser?.id,
        lastName,
        firstName,
        zip: parseInt(zipCode) || 0,
        location: {
          type: "Point",
          coordinates: [Coordinates?.lat, Coordinates?.lng],
        },
      },
    }).then((response) => {
      let locationData = {
        type: "Point",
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
      refetchQueries: [CURRENT_USER_DATA, GET_PROGRAM_TRACKS],
    });
    navigation.goBack();
    setLoading(false);
  };
  const setUserLocation = (data: any, details: any) => {
    setSelectedAddress(data?.description);
    const zipResult = details?.address_components.find(
      (addressComponent: any) => addressComponent.types.includes("postal_code")
    )?.short_name;
    const Coords = details?.geometry?.location;
    setCoordinates(Coords);
    if (zipResult) {
      setZip(zipResult);
      setZipError("");
    } else {
      setZip("");
      setZipError("");
    }
    getCityName(
      details?.geometry?.location?.lat,
      details?.geometry?.location?.lng
    );
  };
  return (
    <View style={styles.resetPasswordMain}>
      <KeyboardAvoidingView
        style={styles.resetPasswordMain}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {loadingUserData && userAddressLoading && screenLoading ? (
          <ActivityIndicator
            color={Colors.boldGreenGround}
            size="small"
            style={{ flex: 1 }}
          />
        ) : (
          <ScrollView
            style={styles.resetPasswordScroll}
            bounces={false}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
          >
            <CustomBackButton
              onPress={handleBackNavigation}
              onPressSetting={handleSettingNavigation}
            />
            {userData?.getCurrentUser?.displayName && (
              <Text style={styles.resetPasswordTitle}>{`${LanguageTranslation(
                "HEY",
                language[0]
              )} ${userData?.getCurrentUser?.displayName}`}</Text>
            )}
            <View style={{ flex: 1 }}>
              <ImageBackground
                style={styles.detailBackImg}
                source={require("../../assets/images/YouBackground.png")}
              >
                <Image
                  style={styles.resetPasswordUserProfile}
                  resizeMode="cover"
                  source={
                    data?.getCurrentUser?.profilePicture
                      ? { uri: data?.getCurrentUser?.profilePicture?.url }
                      : require("../../assets/images/confirmation.png")
                  }
                />
                <Input
                  label={"Enter First Name"}
                  inputStyle={styles.inputTwo}
                  value={
                    firstName ||
                    userData?.getCurrentUser?.userSetting?.firstName
                  }
                  onChangeText={(text) => setFirstName(text)}
                  autoFocus
                />
                <Input
                  label={"Enter Last Name"}
                  inputStyle={styles.input}
                  value={
                    lastName || userData?.getCurrentUser?.userSetting?.lastName
                  }
                  onChangeText={(text) => setLastName(text)}
                />
                <Input
                  right={
                    <TextInput.Icon name={"email"} color={Colors.iconGray} />
                  }
                  label={"Enter Email"}
                  editable={false}
                  inputStyle={styles.input}
                  value={
                    email ||
                    userData?.getCurrentUser?.emailsByOwnerId?.nodes[0]?.email
                  }
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  colorProp={"#D3D3D3"}
                  outlineColor={"#D3D3D3"}
                  textColorProp={Colors.suvaGray}
                />
                <View style={styles.InputRowView}>
                  <TextInput
                    mode="outlined"
                    autoCapitalize="none"
                    label={LanguageTranslation("APT", language[0])}
                    value={apt}
                    outlineColor={Colors.iconGray}
                    activeOutlineColor={Colors.boldBlue}
                    underlineColor="transparent"
                    activeUnderlineColor="transparent"
                    underlineColorAndroid="transparent"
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
                    mode="outlined"
                    autoCapitalize="none"
                    label={LanguageTranslation("ZIP", language[0])}
                    value={zipCode === "0" ? "" : zipCode}
                    outlineColor={Colors.iconGray}
                    activeOutlineColor={Colors.boldBlue}
                    underlineColor="transparent"
                    activeUnderlineColor="transparent"
                    underlineColorAndroid="transparent"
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
                {zipError !== "" && (
                  <Text style={styles.zipErrorText}>{zipError}</Text>
                )}
                <>
                  {focus ? (
                    <>
                      <CustomLocationInput
                        placeholder={LanguageTranslation(
                          "STREET_ADDRESS",
                          language
                        )}
                        onPress={(data: any, details: any) =>
                          setUserLocation(data, details)
                        }
                        style={locationStyle}
                        textInputProps={{
                          clearButtonMode: false,
                          autoFocus: true,
                          onChangeText: (text: any) => {
                            setZip(""), setZipError("");
                          },
                        }}
                      />
                    </>
                  ) : (
                    <Input
                      label={
                        LanguageTranslation("STREET_ADDRESS", language) ||
                        "Street Address"
                      }
                      inputStyle={styles.input}
                      value={
                        userAddressData?.user?.addressesByOwnerId?.nodes[0]
                          ?.addressLine1 === undefined ||
                        selectedAddress === undefined
                          ? LanguageTranslation("PROFILE_SETTING_ADD_ADDRESS", language) ||"Select Your Location"
                          : selectedAddress
                      }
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
                label={LanguageTranslation("DONE", language[0])}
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
