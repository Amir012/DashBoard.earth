import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { styles } from "./styles";
import Icon from "react-native-vector-icons/EvilIcons";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import Button from "components/Button";
import Colors from "constants/Colors";
import Location from "../../assets/svg/location.svg";
import { LA } from "../../components/Neighborhood";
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
  };
  const handleNeighborhood = (item: any) => {
    (async () => {
      let neighbourhood_name = item?.neighborhood;
      let location = {
        lat: item?.coords?.lat,
        lng: item?.coords?.lng,
      };
      console.log(item);
      await AsyncStorage.setItem("neighbourhood_name", neighbourhood_name);
      await AsyncStorage.setItem("LOCATION", JSON.stringify(location));
      navigation.reset({
        index: 0,
        routes: [{ name: "Loading" }],
      });
    })();
  };
  return (
    <View style={styles.settingMain}>
      <View style={{ marginTop: 70, flexDirection: "row" }}>
        <CustomBackButton
          containerStyle={styles.backButton}
          disable
          onPress={handleBackNavigation}
        />
        <Text style={styles.userNeightborhood}>{LanguageTranslation(
              "SETTINGS_EDIT_NEIGHBORHOOD",
              languages
            )}</Text>
      </View>
      <View style={styles.container}>
        <View
          style={{
            borderWidth: 0.5,
            borderRadius: 5,
            flexDirection: "row",
            height: 40,
            marginHorizontal: 20,
            alignItems: "center",
            backgroundColor: "#FFFFFF",
          }}
        >
          <View style={{ paddingHorizontal: 10 }}>
            <Icon name="search" size={24} color={Colors.black} />
          </View>
          <TextInput
            style={styles.searchInput}
            placeholder={LanguageTranslation(
              "SETTINGS_CHANGE_YOUR_NEIGHBORHOOD",
              languages
            )}
            placeholderTextColor={"#253837"}
            value={searchText}
            onChangeText={handleSearch}
          />
        </View>
        <View style={{ borderTopWidth: 0.5, marginTop: 25 }}>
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
                    <View style={{ borderBottomWidth: 0.5 }}>
                      <TouchableOpacity
                        style={{ flexDirection: "row", paddingVertical: 15 }}
                        onPress={() => handleNeighborhoodPress(item)}
                      >
                        <View style={{ paddingLeft:20,paddingRight:15 }}>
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
     {emptyText ===false?
      <View style={styles.buttonView}>
      <Button
        disabled={saveCahnges}
        style={styles.Selector_button}
        label={"save changes"}
        labelStyle={{ color: "#000000" }}
        onPress={() => handleNeighborhood(selectedNeighborhood)}
      />
    </View>:null
     }
    </View>
  );
};
export default NeighborhoodScreen;
