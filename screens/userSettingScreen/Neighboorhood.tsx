import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { styles } from "./styles";
import Icon from "react-native-vector-icons/EvilIcons";
import { useRecoilValue } from "recoil";
import {
  LanguageData,
  LocationTypeData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import Button from "components/Button";
import Colors from "constants/Colors";
import Location from "../../assets/svg/location.svg";
import { LA } from "../../components/Neighborhood";
import { LinearGradient } from "expo-linear-gradient";
import { ACCESS_TOKEN, storageService } from "services/storage";

import { useMutation, useQuery } from "@apollo/client";
import { GET_USER_LOCATION, UPDATE_USER_LOCATION } from "modules/Auth";
import {
  CREATE_USER_LOCATION,
  UPDATE_USER_SETTINGS,
  UPDATE_USER_SETTINGS_NEIGHBORHOOD,
} from "modules/Actions";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import { Ionicons } from "@expo/vector-icons";
import { analyticsService } from "services/analytics";

interface Props {
  navigation: any;
  route: any;
}

const NeighborhoodScreen: React.FC<Props> = ({ navigation, route }) => {
  const [searchText, setSearchText] = useState("");
  const languages = useRecoilValue(LanguageData);
  const [language, setLanguage] = useState("");
  const [saveCahnges, setSaveCahnges] = useState(true);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(null);
  const [dataRrender, setDataRender] = useState(null);
  const [emptyText, setEmptyText] = useState(false);
  const [accessToken, setAccessToken] = useState("");
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const locationTypeData = useRecoilValue(LocationTypeData);
  const [UpdateUserLocation] = useMutation<unknown>(UPDATE_USER_LOCATION);
  const [UpdateUserSetting] = useMutation<unknown>(
    UPDATE_USER_SETTINGS_NEIGHBORHOOD
  );
  const { Segment } = useSegment();
  let Dictionary = route?.params?.data === "meTab" ? true : false;
  const { data, loading } = useQuery(GET_USER_LOCATION, {
    fetchPolicy: "no-cache",
  });
  useEffect(() => {}, [data, !loading]);
  useEffect(() => {
    (async () => {
      const localStoreLanguage = await AsyncStorage.getItem("Language");
      if (localStoreLanguage) {
        setLanguage(localStoreLanguage);
      } else {
        const { locale } = await Localization.getLocalizationAsync();
        const spanish = locale.substring(0, 2);
        if (spanish === "es") {
          await AsyncStorage.setItem("Language", "es-mx");
          setLanguage("es-mx");
        } else {
          await AsyncStorage.setItem("Language", "en-us");
          setLanguage("en-us");
        }
      }
    })();
  }, []);
  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const handleSearch = (text: any) => {
    setSearchText(text);
    const filtered = LA?.filter((item) =>
      item?.neighborhood?.toLowerCase()?.includes(text?.toLowerCase())
    );
    if (filtered?.length === 1) {
      setSelectedNeighborhood(filtered[0]);
      analyticsService.track({
        event: "user_neighborhood",
        userId: loggedInUserId,
      });
    }

    const dataToRender: any = text ? filtered : LA;
    setDataRender([...dataToRender]);
    if (dataToRender.length === 0) {
      setEmptyText(true);
    } else {
      setEmptyText(false);
    }
  };
  useEffect(() => {
    (async () => {
      const token: any = await AsyncStorage.getItem(ACCESS_TOKEN);
      setAccessToken(token);
    })();
  }, [ACCESS_TOKEN]);
  useEffect(() => {
    if (
      searchText?.toLocaleLowerCase() ===
      selectedNeighborhood?.neighborhood?.toLocaleLowerCase()
    ) {
      setSaveCahnges(false);
    } else {
      setSaveCahnges(true);
    }
  }, [searchText, selectedNeighborhood]);

  useEffect(() => {
    handleSearch("");
  }, []);

  const handleNeighborhoodPress = async (neighborhood: any) => {
    setSelectedNeighborhood(neighborhood);
    analyticsService.track({
      event: "user_neighborhood",
      userId: loggedInUserId,
    });
    setSaveCahnges(false);
    handleSearch(neighborhood?.neighborhood);
    // You can perform additional actions here if needed
    if (accessToken === null) {
      let neighbourhood_name = neighborhood?.neighborhood;
      let location: any = {
        lat: neighborhood?.coords?.lat,
        lng: neighborhood?.coords?.lng,
      };
      await AsyncStorage.setItem(
        "neighborhoodLocation",
        JSON.stringify(location)
      );
      handleSearch("");
      if (loggedInUserId) {
        Segment?.cio?.track(loggedInUserId, {
          name: "user_neighborhood",
          data: {
            neighborhood: neighborhood?.neighborhood,
          },
        });
        analytics.track("user_neighborhood", {
          neighborhood: neighborhood?.neighborhood,
        });
        analytics.getPeople().set({
          neighborhood: neighborhood?.neighborhood,
        });
        Segment?.cio?.identify(loggedInUserId, {
          neighborhood: neighborhood?.neighborhood,
          email: loggedInUserEmail,
        });
      } else {
        Segment?.cio?.trackAnonymous({
          name: "user_neighborhood",
          data: {
            neighborhood: neighborhood?.neighborhood,
          },
        });
        analytics.track("user_neighborhood", {
          neighborhood: neighborhood?.neighborhood,
        });
        analytics.getPeople().set({
          neighborhood: neighborhood?.neighborhood,
        });
      }

      navigation.navigate("SignUpSocialScreen", {
        data: {
          neighbourhood_name,
          location,
        },
      });
    }
  };
  const handleNeighborhood = (item: any) => {
    (async () => {
      let neighbourhood_name = item?.neighborhood;
      let location = {
        lat: item?.coords?.lat,
        lng: item?.coords?.lng,
      };
      const token: any = await storageService.getAccessToken();
      const userId = await storageService.getUserId();
      const id = data?.getCurrentUser?.userSetting?.id;
      if (
        data?.getCurrentUser?.userSetting?.user?.userLocations?.nodes[0]?.id
      ) {
        let location_id =
          data?.getCurrentUser?.userSetting?.user?.userLocations?.nodes[0]?.id;
        await UpdateUserLocation({
          variables: {
            id: location_id,
            location: {
              type: "Point",
              coordinates: [location?.lat, location?.lng],
            },
            SettingId: id,
            neighborhood: neighbourhood_name,
          },
        });
        await UpdateUserSetting({
          variables: {
            location: {
              type: "Point",
              coordinates: [location?.lat, location?.lng],
            },
            userId: userId,
            id: id,
            neighborhood: neighbourhood_name,
          },
        });
      } else {
        let typeId = locationTypeData?.find(
          (locationType: any) => locationType?.name === "home"
        );
        if (typeId) {
          await createUserLocation({
            variables: {
              location: {
                type: "Point",
                coordinates: [location?.lat, location?.lng],
              },
              userId: userId,
              name: typeId?.name,
              typeId: typeId?.id,
              id: id,
              neighbourhood: neighbourhood_name,
            },
          });
          await UpdateUserSetting({
            variables: {
              location: {
                type: "Point",
                coordinates: [location?.lat, location?.lng],
              },
              userId: userId,
              id: id,
              neighborhood: neighbourhood_name,
            },
          });
        }
      }
      setAccessToken(token);
      navigation.reset({
        index: 0,
        routes: [{ name: "Loading" }],
      });
    })();
  };
  return (
    <View style={styles.settingMain}>
      <View style={styles.header_view}>
        <View style={styles.back_button_container}>
          <TouchableOpacity
            style={styles.back_button_view}
            onPress={handleBackNavigation}
          >
            <Ionicons
              name="chevron-back-sharp"
              size={20}
              color={Colors.black}
            />
          </TouchableOpacity>
        </View>
        {Dictionary === false ? (
          <View>
            <Image
              style={{ width: 186, height: 8 }}
              resizeMode="contain"
              source={require("../../assets/images/Progress_bar_2.png")}
            />
          </View>
        ) : null}
      </View>
      <View>
        <Text style={styles.userNeightborhood}>
          {LanguageTranslation("ONBOARDING_NEIGBORHOOD_HEADER", languages) ||
            "Join your neighborhood!"}
        </Text>
        <Text style={styles.userNeightborhood_text}>
          {LanguageTranslation(
            "ONBOARDING_NEIGHBORHOOD_SUBHEADER",
            languages
          ) ||
            "Climate adaptation starts locally. We’ll guide you toward actions happening in your community."}
        </Text>
      </View>

      <View style={styles.container}>
        <View style={styles.input_field}>
          <LinearGradient
            style={styles.gradient}
            locations={[0, 0.7, 1]}
            colors={[
              Colors.boldGreenGround,
              Colors.gradient_search_field,
              Colors.gradient_search_field,
            ]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 0, y: 0 }}
          >
            <View style={styles.gradient_view}>
              <View style={{ paddingHorizontal: 10 }}>
                <Icon name="search" size={24} color={Colors.black} />
              </View>
              <TextInput
                style={styles.searchInput}
                placeholder={
                  LanguageTranslation(
                    "ONBOARDING_SEARCH_NEIGHBORHOOD",
                    languages
                  ) || "Search"
                }
                placeholderTextColor={"#253837"}
                value={searchText}
                onChangeText={handleSearch}
              />
            </View>
          </LinearGradient>
        </View>
        <View style={{ marginTop: 10, flex: 1 }}>
          {emptyText === false ? (
            <>
              <FlatList
                data={dataRrender}
                renderItem={({ item }) => (
                  <ScrollView
                    style={styles.neighborhood_scroll}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                  >
                    <TouchableOpacity
                      style={{ flexDirection: "row", paddingVertical: 15 }}
                      onPress={() => handleNeighborhoodPress(item)}
                    >
                      <View style={{ paddingLeft: 20, paddingRight: 15 }}>
                        <Location height={28} width={22} />
                      </View>
                      <Text style={styles.listItem}>{item?.neighborhood}</Text>
                    </TouchableOpacity>
                    <View style={styles.scroll_view}></View>
                  </ScrollView>
                )}
              />
            </>
          ) : (
            <View style={styles.empty_view}>
              <Text style={styles.emptyText}>
                {LanguageTranslation("SETTINGS_NO_NEIGHBORHOOD", languages)}
              </Text>
            </View>
          )}
        </View>
      </View>
      {emptyText === false && accessToken ? (
        <View style={styles.buttonView}>
          <Button
            disabled={saveCahnges}
            style={styles.Selector_button}
            label={"save changes"}
            labelStyle={{ color: "#000000" }}
            onPress={() => handleNeighborhood(selectedNeighborhood)}
          />
        </View>
      ) : null}
    </View>
  );
};
export default NeighborhoodScreen;
