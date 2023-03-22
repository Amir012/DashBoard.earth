import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  View,
  Image,
  Alert,
  Text,
  TouchableOpacity,
  BackHandler,
  Platform,
} from "react-native";
import * as Notifications from "expo-notifications";
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  partnerTrackAvaiable,
  UserSavedLocationWithBound,
} from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  CREATE_USER_ADDRESS,
  CREATE_USER_LOCATION,
  UPDATE_USER_ADDRESS_CITY_STATE,
  UPDATE_USER_SETTINGS,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { Entypo, FontAwesome } from "@expo/vector-icons";
import Colors from "constants/Colors";
import Button from "components/Button";
import { TextInput } from "react-native-paper";
import { LanguageTranslation } from "utils/LanguageData";
import { useFocusEffect } from "@react-navigation/native";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LoadingButton from "components/LoadinButton";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { styles } from "./styles";
import {
  CURRENT_USER_DATA,
  GET_USER_ADDRESS,
  GET_ZIP_CODES,
} from "modules/Auth";
import {
  AVAILABLE_PATH,
  GET_SINGLE_TRACK_NAME,
  GET_USER_LOCATION,
} from "modules/Program";
import Modal from "react-native-modal";
import Union from "../../assets/svg/Union_cross.svg";
import CustomLocationInput from "./component/CustomLocationInput";
import Typography from "constants/Typography";
interface Props {
  navigation: any;
  route: any;
}
const WelcomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const [locationTypeId, setLocationTypeId] = useState<any>(null);
  const [apt, setApt] = useState("");
  const { Segment } = useSegment();
  const [zipCode, setZip] = useState("");
  const [zipError, setZipError] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [UpdateUserSetting] = useMutation(UPDATE_USER_SETTINGS);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const [Coordinates, setCoordinates] = useState<any>(null);
  const [cityName, setCityName] = useState("");
  const [stateName, setStateName] = useState("");
  const [countyProvince, setCountyProvince] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [addressLine3, setAddressLine3] = useState("");
  const [cityNameIs, setCityNameIs] = useState("");
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const [updateUserAddress] = useMutation(UPDATE_USER_ADDRESS_CITY_STATE);
  const [createUserAddress] = useMutation(CREATE_USER_ADDRESS);
  const [addressLineOne, setAddressLineOne] = useState("");
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const setUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );
  const [userID, setUserId] = React.useState(null);
  const [Id, setId] = React.useState(null);
  const [visible, setVisible] = useState<any>(false);

  const { data: userAddressData } = useQuery(GET_USER_ADDRESS, {
    variables: { userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  const [availablePath, { data: availAblePartnerTrack }] = useLazyQuery(
    AVAILABLE_PATH,
    {
      fetchPolicy: "network-only",
    }
  );

  const { data: locationTypeData, loading: locationTypeLoading } = useQuery(
    USER_LOCATION_TYPE,
    {
      fetchPolicy: "network-only",
    }
  );

  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  const [getTrackName, { data: singleTrackdata }] = useLazyQuery(
    GET_SINGLE_TRACK_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

  const { data: zipCodeData } = useQuery(GET_ZIP_CODES, {
    fetchPolicy: "network-only",
  });

  const skipLoction = async () => {
    let latitude = "34.053477";
    let longitude = "-118.242893";
    setUploadingImage(true);
    setZip("90012");
    setVisible(!visible);
    await createUserLocation({
      variables: {
        location: {
          type: "Point",
          coordinates: [latitude, longitude],
        },
        userId: userID,
        name: locationTypeId?.name ?? "",
        typeId: locationTypeId?.id ?? "",
      },
    });
    await UpdateUserSetting({
      variables: {
        zip: parseInt(zipCode),
        location: {
          type: "Point",
          coordinates: [latitude, longitude],
        },
        userId: userID,
        id: Id,
      },
    });
    await createUserAddress({
      variables: {
        addressLine3: "200 N Spring St, Los Angeles",
        county: "United States",
        city: "Los Angeles",
        state: "California",
        ownerId: userID,
        postCode: "90012",
        addressLine1: "200 N Spring St, Los Angeles, CA 90012, USA",
        other: apt,
      },
      refetchQueries: [GET_USER_ADDRESS],
    }).then((response) => {
      getUserLocation({ variables: { userId: userID } });
    });
  };

  useEffect(() => {
    if (!locationTypeLoading && locationTypeData) {
      let typeId = locationTypeData?.userLocationTypes?.nodes?.find(
        (locationType: any) => locationType?.name === "home"
      );
      if (typeId) {
        setLocationTypeId(typeId);
      }
    }
  }, [locationTypeData, locationTypeLoading]);

  React.useEffect(() => {
    (async () => {
      const user_id: any = await AsyncStorage.getItem("USER_ID");
      setUserId(user_id);
    })();
  });

  useEffect(() => {
    if (userData) {
      if (userData?.getCurrentUser?.userSetting?.id) {
        setId(userData?.getCurrentUser?.userSetting?.id);
      } else {
        setId(route?.params?.userSettingId);
      }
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
      BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => {
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
      };
    }, [])
  );

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });

  const updateUserSetting = async () => {
    if (Coordinates) {
      if (!zipCode) {
        setZipError(LanguageTranslation("ENTER_ADDRESS_INVALID", language));
        return;
      }

      let latitude = Coordinates?.lat;
      let longitude = Coordinates?.lng;
      setUploadingImage(true);
      if (userAddressData?.user?.addressesByOwnerId?.nodes?.length > 0) {
        await updateUserAddress({
          variables: {
            addressLine3: addressLine3,
            county: countyProvince,
            city: cityNameIs,
            state: stateName,
            addressLine1: addressLine1 === "" ? addressLineOne : addressLine1,
            ownerId: userID,
            postCode: zipCode,
            updateAddressId:
              userAddressData?.user?.addressesByOwnerId?.nodes[0]?.id,
            other: apt,
          },
        });
      } else {
        await createUserAddress({
          variables: {
            addressLine3: addressLine3,
            county: countyProvince,
            city: cityNameIs,
            state: stateName,
            ownerId: userID,
            postCode: zipCode,
            addressLine1: addressLine1 === "" ? addressLineOne : addressLine1,
            other: apt,
          },
          refetchQueries: [GET_USER_ADDRESS],
        });
      }
      await createUserLocation({
        variables: {
          location: {
            type: "Point",
            coordinates: [latitude, longitude],
          },
          userId: userID,
          name: locationTypeId?.name ?? "",
          typeId: locationTypeId?.id,
        },
      });
      await UpdateUserSetting({
        variables: {
          zip: parseInt(zipCode),
          location: {
            type: "Point",
            coordinates: [latitude, longitude],
          },
          userId: userID,
          id: Id,
        },
      }).then((response) => {
        getUserLocation({ variables: { userId: userID } });
      });
    } else {
      Alert.alert("Hold on!", "You need to select your location first", [
        {
          text: "Cancel",
          onPress: () => null,
          style: "cancel",
        },
        { text: "Okay", onPress: () => null },
      ]);
    }
  };

  useEffect(() => {
    (async () => {
      let permission: any;
      let token: any = "";
      let platform: any = Platform.OS;
      if (!__DEV__) {
        try {
          permission = await Notifications?.requestPermissionsAsync();
          console.log(permission, " permission");
          token = (await Notifications?.getDevicePushTokenAsync()).data;
          console.log(token, " token");
        } catch (error) {
          console.log(token, " token");
        }
      }
      if (permission?.status === "granted") {
        analytics.getPeople().set({ notifications_setting: "yes" });
        Segment?.cio?.identify(loggedInUserId, {
          notifications_setting: "yes",
          push_token: token || "",
          email: loggedInUserEmail,
        });
        if (token !== "") {
          Segment?.cio?.addDevice(loggedInUserId, token, platform, { primary: true });
        }
      } else if (permission?.status === "denied") {
        analytics.getPeople().set({ notifications_setting: "no" });
        Segment?.cio?.identify(loggedInUserId, {
          notifications_setting: "no",
          push_token: token || "",
          email: loggedInUserEmail,
        });
      }
    })();
  }, []);

  useEffect(() => {
    if (locationData && !locationLoading) {
      availablePath({
        variables: {
          location: {
            type: "Point",
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
      setUserSavedLocationWithBound(locationData);
    }
  }, [locationData, locationLoading]);

  useEffect(() => {
    if (availAblePartnerTrack?.tracks?.totalCount > 0) {
      setPartnerTrackAvaiable(true);
      imageUploading();
    } else {
      if (availAblePartnerTrack) {
        setPartnerTrackAvaiable(false);
        imageUploading();
      }
    }
  }, [availAblePartnerTrack]);

  const imageUploading = () => {
    const ZipData = zipCodeData?.zipCodes?.nodes?.find(
      (item: any) => parseInt(zipCode) === item?.zip
    );
    (async () => {
      analytics.track("address_entered",{
        zipecode:ZipData,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "address_entered",
        data:{
          zipecode:ZipData,
        }      
      });
      if (ZipData) {
        await AsyncStorage.setItem("ADDRESS", "true");
        if (
          ParamsList?.trackId ||
          ParamsList?.actionId ||
          ParamsList?.orgHomePage
        ) {
          analytics.track("onboarding_to_path_preview_from_deep_link", {
            track_name: singleTrackdata?.track?.name,
          });
          Segment?.cio?.track(loggedInUserId, {
            name: "onboarding_to_path_preview_from_deep_link",
            data: {
              track_name: singleTrackdata?.track?.name,
            },
          });
          if (ParamsList?.orgHomePage) {
            navigation.replace("Root");
          } else {
            navigation.navigate("Root");
          }
        } else {
          navigation.navigate("Root");
        }
      } else {
        setUploadingImage(false);
        navigation.navigate("OnboardingCityScreen", {
          description: cityName,
          previousScreen: "WelcomeScreen",
        });
      }
    })();
  };

  const handleNonResident = () => {
    analytics.track("onboarding_not_an_LA_resident_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_not_an_LA_resident_clicked",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };

  const setUserLocation = async (data: any, details: any) => {
    setAddressLineOne(data?.description);
    setCityName(data?.structured_formatting?.secondary_text);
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
    await fetch(
      "https://maps.googleapis.com/maps/api/geocode/json?address=" +
        details?.geometry?.location?.lat +
        "," +
        details?.geometry?.location?.lng +
        "&key=AIzaSyAUyfI0da05cjaZ6B5zusJ9eqs00AIfakw"
    )
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson) {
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
        }
      })
      .catch((error) => {
        setAddressLine1("");
        setAddressLine2("");
        setAddressLine3("");
        setCountyProvince("");
        setStateName("");
        setCityNameIs("");
      });
  };

  return (
    <View style={styles.LaAddressMain}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.LaAddressMain}
      >
        <TouchableOpacity style={styles.LaAddressBackButton}>
          <FontAwesome size={32} color={Colors.primaryGround900} />
        </TouchableOpacity>
        <Text style={styles.LaAddressTitle}>
          {LanguageTranslation("ENTER_ADDRESS", language)}
        </Text>

        <Text style={styles.LaAddressDes}>
          {LanguageTranslation("ENTER_ADDRESS_SUB_TITLE", language)}
        </Text>
        <View>
          <View style={styles.LaAddressRowView}>
            <TextInput
              mode="outlined"
              autoCapitalize="none"
              label={LanguageTranslation("APT", language)}
              value={apt}
              outlineColor={Colors.iconGray}
              activeOutlineColor={Colors.boldBlue}
              underlineColor="transparent"
              activeUnderlineColor="transparent"
              underlineColorAndroid="transparent"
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
              mode="outlined"
              autoCapitalize="none"
              label={LanguageTranslation("ZIP", language)}
              value={zipCode}
              outlineColor={Colors.iconGray}
              activeOutlineColor={Colors.boldBlue}
              underlineColor="transparent"
              activeUnderlineColor="transparent"
              underlineColorAndroid="transparent"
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
          <Modal
            animationType="slide"
            transparent={true}
            onBackdropPress={() => setVisible(!visible)}
            onRequestClose={() => setVisible(!visible)}
            visible={visible}
          >
            <View style={styles.containerStyle}>
              <View style={styles.modalContainer}>
                <TouchableOpacity
                  style={styles.Modalclose}
                  onPress={() => setVisible(!visible)}
                >
                  <Union />
                </TouchableOpacity>
                <Text style={styles.modalDescription}>
                  {LanguageTranslation("ADDRESS_CONFIRM_MESSAGE", language) ||
                    "Your experience will be based on available actions at City Hall. Update your address in your profile any time!"}
                </Text>

                <TouchableOpacity
                  onPress={() => {
                    analytics.track("address_skipped");
                    Segment?.cio?.track(loggedInUserId, {
                      name: "address_skipped",
                    });
                    skipLoction();
                  }}
                  style={styles.okButton}
                >
                  <Text style={styles.okay}>
                    {LanguageTranslation(
                      "ADDRESS_CONFIRM_OK_BUTTON",
                      language
                    ) || "Okay"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          {zipError !== "" && (
            <Text style={styles.zipErrorText}>{zipError}</Text>
          )}
          <TouchableOpacity
            disabled={uploadingImage}
            onPress={() => setVisible(true)}
            style={styles.SkipAdressContainer}
          >
            <Text style={styles.SkipAdress}>
              {LanguageTranslation("ADDRESS_SKIP_BUTTON", language) ||
                "skip for now"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleNonResident}>
            <Text style={styles.LaAddressSubTitle}>
              {LanguageTranslation("NOT_AN_LA_RESIDENT", language)}
            </Text>
          </TouchableOpacity>
          <CustomLocationInput
            placeholder={LanguageTranslation("STREET_ADDRESS", language)}
            onPress={(data: any, details: any) =>
              setUserLocation(data, details)
            }
            textInputProps={{
              clearButtonMode: false,
              autoFocus: true,
              onChangeText: (text: any) => {
                setZip(""), setZipError(""), setCoordinates(null);
              },
            }}
          />
        </View>
        <Image
          source={require("../../assets/images/addressFrame.png")}
          style={[styles.LaAddressImg]}
        />
        {uploadingImage ? (
          <LoadingButton containerStyle={styles.LaAddressBtn} />
        ) : (
          <Button
            style={styles.LaAddressBtn}
            type="primary"
            label={LanguageTranslation("ACTION_COMPLETION_BUTTON", language)}
            onPress={() => updateUserSetting()}
          />
        )}
      </KeyboardAvoidingView>
    </View>
  );
};
export default WelcomeScreen;
