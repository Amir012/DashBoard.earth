import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  View,
  Image,
  Text,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import Colors from "constants/Colors";
import Screen from "components/Screen";
import Button from "components/Button";
import BackIcon from "assets/svg/back.svg";
import { TextInput } from "react-native-paper";
import Typography from "constants/Typography";
import {
  LanguageData,
  LocationTypeData,
  LoggedInUserId,
  UserSavedBounds,
} from "services/state";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { useMutation, useQuery } from "@apollo/client";
import { CREATE_USER_LOCATION, UPDATE_USER_SETTINGS } from "modules/Actions";
import { CURRENT_USER_DATA } from "modules/Auth";
import { styles } from "./styles";
import { GET_USER_LOCATION } from "modules/Program";
import LoadingButton from "components/LoadinButton";
import { StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "navigation/types";

type Props = StackScreenProps<RootStackParamList, "UpdateUserLocation">;

const UpdateUserLocation: React.FC<Props> = ({ navigation, paramValues }) => {
  const language = useRecoilState(LanguageData);
  const [apt, setApt] = useState("");
  const [zipCode, setZip] = useState("");
  const [loadingMutation, setLoadingMutation] = useState(false);
  const [Coordinates, setCoordinates] = useState<any>(null);
  const [locationTypeId, setLocationTypeId] = useState<any>(null);
  const locationTypeData = useRecoilValue(LocationTypeData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [UpdateUserSetting] = useMutation(UPDATE_USER_SETTINGS);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);

  const { data: locationData, loading: locationLoading } = useQuery(
    GET_USER_LOCATION,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );
  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  React.useEffect(() => {
    let typeId = locationTypeData?.find(
      (locationType: any) => locationType?.name === "home"
    );
    if (typeId) {
      setLocationTypeId(typeId);
    }
  }, []);

  useEffect(() => {
    if (!locationLoading && locationData) {
      if (locationData?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(locationData?.userSettings?.nodes[0]?.bounds);
      }
    }
  }, [locationData, locationLoading]);

  const updateUserSetting = async () => {
    if (Coordinates) {
      setLoadingMutation(true);
      let latitude = Coordinates?.lat;
      let longitude = Coordinates?.lng;
      await createUserLocation({
        variables: {
          location: {
            type: "Point",
            coordinates: [latitude, longitude],
          },
          userId: loggedInUserId,
          name: locationTypeId?.name,
          typeId: locationTypeId?.id,
        },
        refetchQueries: [GET_USER_LOCATION],
      });
      await UpdateUserSetting({
        variables: {
          zip: parseInt(zipCode),
          location: {
            type: "Point",
            coordinates: [latitude, longitude],
          },
          userId: loggedInUserId,
          id: userData?.getCurrentUser?.userSetting?.id,
        },
      }).then((response) => {
        navigation.replace("DetailPhotoUpload", {
          params: paramValues,
          userLocationSetup: true,
        });
      });
      setLoadingMutation(false);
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
  return (
    <Screen style={styles.updateLocationContainer}>
      <SafeAreaView style={styles.updateLocationContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.updateLocationScreen}
        >
          <ScrollView
            style={styles.updateLocationScrollView}
            keyboardShouldPersistTaps="handled"
          >
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <BackIcon style={styles.updateLocationBackIcon} />
            </TouchableOpacity>
            <Text style={styles.updateLocationHeaderTitle}>
              {LanguageTranslation("ADD_HOME_ADDRESS", language[0])}
            </Text>
            <Text
              style={[styles.updateLocationInfoText, Typography.Bodyregular]}
            >
              {LanguageTranslation("ADD_HOME_ADDRESS_INFO", language[0])}
            </Text>
            <Image
              style={styles.updateLocationImg}
              resizeMode="cover"
              source={require("../../assets/images/UpdateLocationImage.png")}
            />
            <GooglePlacesAutocomplete
              textInputProps={{
                secureTextEntry: true,
              }}
              styles={{
                description: {
                  fontSize: 15,
                  fontFamily: "Lato_400Regular",
                  lineHeight: 17,
                  color: Colors.primaryGround900,
                },
                separator: {
                  backgroundColor: Colors.iconGray,
                },
                container: {
                  width: "100%",
                  marginTop: 40,
                },
                textInput: {
                  height: 56,
                  borderWidth: 1,
                  justifyContent: "center",
                  paddingLeft: 16,
                  backgroundColor: Colors.secondrySkyGround,
                  borderColor: Colors.iconGray,
                  color: Colors.black,
                },
              }}
              numberOfLines={1}
              disableScroll={false}
              listViewDisplayed={true}
              enablePoweredByContainer={false}
              fetchDetails={true}
              placeholder={LanguageTranslation("STREET_ADDRESS", language[0])}
              onPress={(data, details) => {
                const zipResult = details?.address_components.find(
                  (addressComponent) =>
                    addressComponent.types.includes("postal_code")
                )?.short_name;
                const Coords = details?.geometry?.location;
                setCoordinates(Coords);
                if (zipResult) {
                  setZip(zipResult);
                } else {
                  setZip("");
                }
              }}
              textInputProps={{
                clearButtonMode: false,
                onChangeText: (text) => {
                  setCoordinates(null);
                },
              }}
              onFail={(error) => console.log("error : ", error)}
              query={{
                key: "AIzaSyDSqH7i8R4t4ZRMK21XvyAS5e7TShO7Axc",
                language: "en",
                types:
                  "address" ||
                  "geocode" ||
                  "establishment" ||
                  "(cities)" ||
                  "(regions)",
              }}
            />
            <View style={styles.updateLocationRowView}>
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
                placeholderTextColor={Colors.iconGray}
                onChangeText={(text) => setApt(text)}
                style={[styles.updateLocationInputApt, Typography.Bodyregular]}
                theme={{
                  colors: {
                    primary: Colors.lightGreen,
                    text: Colors.black,
                    background: Colors.secondrySkyGround,
                    placeholder: Colors.black,
                  },
                }}
              />
              <TextInput
                mode="outlined"
                autoCapitalize="none"
                label={LanguageTranslation("ZIP", language[0])}
                value={zipCode}
                outlineColor={Colors.iconGray}
                activeOutlineColor={Colors.boldBlue}
                underlineColor="transparent"
                activeUnderlineColor="transparent"
                underlineColorAndroid="transparent"
                placeholderTextColor={Colors.iconGray}
                onChangeText={(text) => setZip(text)}
                style={[styles.updateLocationInputZip, Typography.Bodyregular]}
                theme={{
                  colors: {
                    primary: Colors.lightGreen,
                    text: Colors.black,
                    background: Colors.secondrySkyGround,
                    placeholder: Colors.black,
                  },
                }}
              />
            </View>
            {loadingMutation ? (
              <LoadingButton containerStyle={styles.updateLocationButton} />
            ) : (
              <Button
                style={styles.updateLocationButton}
                type="primary"
                label={LanguageTranslation("NEXT", language[0])}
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

export default UpdateUserLocation;
