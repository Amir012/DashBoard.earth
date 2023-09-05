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
import { LanguageData, LocationTypeData, LoggedInUserEmail, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import Button from "components/Button";
import Colors from "constants/Colors";
import Location from "../../assets/svg/location.svg";
import { LA } from "../../components/Neighborhood";
import { LinearGradient } from "expo-linear-gradient";
import { ACCESS_TOKEN } from "services/storage";
import { useMutation, useQuery } from "@apollo/client";
import { GET_USER_LOCATION, UPDATE_USER_LOCATION, UPDATE_USER_SETTING } from "modules/Auth";
import { CREATE_USER_LOCATION, UPDATE_USER_SETTINGS_NEIGHBORHOOD } from "modules/Actions";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";

interface Props {
  navigation: any;
}

const NeighborhoodScreen: React.FC<Props> = ({ navigation }) => {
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
  const [UpdateUserSetting] = useMutation<unknown>(UPDATE_USER_SETTINGS_NEIGHBORHOOD);
  const { Segment } = useSegment();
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
    }

    const dataToRender: any = text ? filtered : LA;
    setDataRender([...dataToRender]);
    if (dataToRender.length === 0) {
      setEmptyText(true);
    } else {
      setEmptyText(false);
    }
  };
  useEffect(()=>{
    (async()=>{
      const token: any = await AsyncStorage.getItem(ACCESS_TOKEN);
      setAccessToken(token);
    })();
  },[ACCESS_TOKEN])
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

  const handleNeighborhoodPress = (neighborhood: any) => {
    setSelectedNeighborhood(neighborhood);
    setSaveCahnges(false);
    handleSearch(neighborhood?.neighborhood);
    // You can perform additional actions here if needed
    if (accessToken === null) {
        let neighbourhood_name = neighborhood?.neighborhood;
        let location = {
          lat: neighborhood?.coords?.lat,
          lng: neighborhood?.coords?.lng,
        };
        setSearchText("")
        if(loggedInUserId){
          Segment?.cio?.track(loggedInUserId,{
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
        }else{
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
      const token: any = await AsyncStorage.getItem(ACCESS_TOKEN);
      const userId = await AsyncStorage.getItem("USER_ID");
      const id=data?.getCurrentUser?.userSetting?.id;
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
            SettingId:id,
            neighborhood:neighbourhood_name,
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
            neighborhood:neighbourhood_name,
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
              id:id,
              neighbourhood:neighbourhood_name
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
              neighborhood:neighbourhood_name,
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
      <View style={{ flexDirection: "row" }}>
        <CustomBackButton
          containerStyle={styles.backButton}
          disable
          onPress={handleBackNavigation}
        />
        <View style={{justifyContent:'center',flex:1,paddingHorizontal:'5%'}}>
        <Image style={{width:"75%",height:8}} resizeMode="contain" source={require('../../assets/images/Progress_bar_2.png')}/>
        </View>
      </View>
      <View>
        <Text style={styles.userNeightborhood}>
          {LanguageTranslation("ONBOARDING_NEIGBORHOOD_HEADER", languages) ||
            "Join your neighborhood!"}
        </Text>
        <Text style={styles.userNeightborhood_text}>
          {LanguageTranslation("ONBOARDING_NEIGHBORHOOD_SUBHEADER", languages) ||
            "Climate adaptation starts locally. We’ll guide you toward actions happening in your community."}
        </Text>
      </View>

      <View style={styles.container}>
        <View
          style={{
            paddingHorizontal: 30,
            width: "100%",
            height: 55,
            borderRadius: 13,
          }}
        >
          <LinearGradient
            style={[
              {
                borderRadius: 13,
                flexDirection: "row",
                height: 55,
                alignItems: "center",
                width: "100%",
              },
            ]}
            locations={[0, 0.7, 1]}
            colors={
             [ Colors.boldGreenGround,Colors.gradient_search_field]

            }
            start={{ x: 0, y: 0.5 }}
            end={{ x: 0, y: 0 }}
          >
            <View
              style={{
                flexDirection: "row",
                alignSelf: "center",
                alignContent: "center",
                justifyContent: "center",
                marginLeft: "0.3%",
                width: "99.3%",
                height: 53,
                alignItems: "center",
                borderRadius: 13,
                backgroundColor: "#FFFFFF",
              }}
            >
              <View style={{ paddingHorizontal: 10 }}>
                <Icon name="search" size={24} color={Colors.black} />
              </View>
              <TextInput
                style={styles.searchInput}
                placeholder={LanguageTranslation(
                  "ONBOARDING_SEARCH_NEIGHBORHOOD",
                  languages
                )||"Search"}
                placeholderTextColor={"#253837"}
                value={searchText}
                onChangeText={handleSearch}
              />
            </View>
          </LinearGradient>
        </View>
        <View style={{ marginTop: 25 }}>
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
                    <View style={{ borderBottomWidth: 0.5,width:"90%",alignSelf:'center' }}>
                      <TouchableOpacity
                        style={{ flexDirection: "row", paddingVertical: 15 }}
                        onPress={() => handleNeighborhoodPress(item)}
                      >
                        <View style={{ paddingLeft: 20, paddingRight: 15 }}>
                          <Location />
                        </View>
                        <Text style={styles.listItem}>
                          {item?.neighborhood}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </ScrollView>
                )}
              />
            </>
          ) : (
            <View
              style={{
                height: "90%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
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
