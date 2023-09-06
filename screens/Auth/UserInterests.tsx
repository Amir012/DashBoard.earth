import { FlatList, Text, View, Image } from "react-native";
import React, { useState } from "react";
import { userIntrestStyle } from "./styles";
import { TouchableOpacity } from "react-native";
import Colors from "constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { useRecoilValue } from "recoil";
import {
  LanguageData, LoggedInUserId,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import Button from "components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation } from "@apollo/client";
import {
  Create_User_Characteristic,
  LOGIN,
  Update_User_characteristic,
} from "modules/Auth";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import global from "services/global";
import {
  Climate_Action,
  GET_Climate_Impact_Image,
  GET_Impact_Images,
} from "modules/Program";
import { LinearGradient } from "expo-linear-gradient";
import Progress from "../../assets/svg/Progress_bar_1.svg";
interface Props {
  navigation: any;
  route: any;
}
const UserInterests: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [charactertistic] = useMutation(Create_User_Characteristic);
  const [Updatecharactertistic] = useMutation(Update_User_characteristic);
  let Dictionary = route?.params?.data === "meTab" ? true : false;
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const [selectedItems, setSelectedItems] = useState([]);

  const handleSignin = async (item: any) => {
    try {
      let climate_interest: any = [];

      if (item !== "skip") {
        selectedItems?.forEach((value: any) => {
          const uppercaseValue = value?.Climate_interest.toUpperCase();
          climate_interest.push(uppercaseValue);
        });
      }

      global.afterAuth = false;

      let selectedList = selectedItems.map((item) => item?.name);
      if (selectedList?.length === 0) {
        selectedList.push("Surprise me!");
        let climate = "surprise";
        const uppercaseValue = climate?.toUpperCase();
        climate_interest.push(uppercaseValue);
      }

      if (item !== "skip") {
        if (loggedInUserId) {
          analytics.track("climate_interest_selected", {
            climate_interest: selectedList,
          });
          Segment?.cio?.track(loggedInUserId, {
            name: "climate_interest_selected",
            data: {
              climate_interest: selectedList,
            },
          });
        } else {
          analytics.track("climate_interest_selected", {
            climate_interest: selectedList,
          });
          Segment?.cio?.trackAnonymous({
            name: "climate_interest_selected",
            data: {
              climate_interest: selectedList,
            },
          });
        }
      }

      await AsyncStorage.setItem(
        "climiate_interest",
        JSON.stringify(climate_interest)
      );

      navigation.navigate("NeighborhoodScreen");
      setSelectedItems([]);
    } catch (error) {
      console.error(error);
      // Handle the error as needed
    }
  };

  const handlePress = (item: any) => {
    let exist = selectedItems.find((value: any) => value?.id === item?.id);
    if (exist) {
      setSelectedItems(
        selectedItems.filter((value: any) => value?.id !== item?.id)
      );
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const data = [
    {
      id: "1",
      Climate_interest: "trees",
      name: LanguageTranslation("CLIMATE_SELECTORS_TREES", language),
      image: require("../../assets/images/trees.png"),
    },
    {
      id: "2",
      Climate_interest: "compost",
      name: LanguageTranslation("CLIMATE_SELECTORS_COMPOST", language),
      image: require("../../assets/images/Compost.png"),
    },
    {
      id: "3",
      Climate_interest: "energy",
      name: LanguageTranslation("CLIMATE_SELECTORS_ENERGY", language),
      image: require("../../assets/images/energy.png"),
    },
    {
      id: "4",
      Climate_interest: "water",
      name: LanguageTranslation("CLIMATE_SELECTORS_WATER", language),
      image: require("../../assets/images/Frame48097556.png"),
    },
    {
      id: "5",
      Climate_interest: "biodiversity",
      name: LanguageTranslation("CLIMATE_SELECTORS_BIODIVERSITY", language),
      image: require("../../assets/images/Biodiversity.png"),
    },
    {
      id: "6",
      Climate_interest: "climate_101",
      name: LanguageTranslation("CLIMATE_SELECTORS_CLIMATE_101", language),
      image: require("../../assets/images/Frame48097557.png"),
    },
    {
      id: "7",
      Climate_interest: "rebates",
      name: LanguageTranslation("CLIMATE_SELECTORS_REBATES", language),
      image: require("../../assets/images/Rebatests.png"),
    },

    {
      id: "8",
      Climate_interest: "surprise",
      name: LanguageTranslation("CLIMATE_SELECTORS_SUPRISE", language),
      image: require("../../assets/images/surprise.png"),
    },
  ];
  const handleClimateChnage = async (item: any) => {
    let climate_interset: any = [];

    selectedItems?.map((value: any) => {
      const uppercaseValue = value?.Climate_interest.toUpperCase();
      climate_interset.push(uppercaseValue);
    });
    let selectedList = selectedItems.map((item) => item?.name);

    const climate_id:any = await AsyncStorage.getItem("climateId");
    const user_Id: any = await AsyncStorage.getItem("USER_ID");

    await AsyncStorage.setItem(
      "climiate_interest",
      JSON.stringify(climate_interset)
    );
    analytics.track("climate_interest_selected", {
      climate_interest: selectedList,
    });
    Segment?.cio?.track(user_Id, {
      name: "climate_interest_selected",
      data: {
        climate_interest: selectedList,
      },
    });
    if (climate_id) {
      try {
        const { data } = await Updatecharactertistic({
          variables: {
            id: JSON.parse(climate_id),
            climateInterest: climate_interset,
          },
          refetchQueries: [
            GET_Climate_Impact_Image,
            Climate_Action,
            GET_Impact_Images,
          ],
        });
      } catch (error) {
        console.error("Mutation error:", error);
      }
    } else {
      await charactertistic({
        variables: {
          userId: user_Id,
          climateInterest: climate_interset,
        },
      });
    }
    navigation.reset({
      index: 0,
      routes: [{ name: "Loading" }],
    });
  };
  const handleSaveChnages = (item: any) => {
    if (route?.params?.data === "meTab") {
      handleClimateChnage(item);
    } else {
      handleSignin(item);
    }
  };
  const listHeader = () => {
    return (
      <>
        <View
          style={userIntrestStyle.header_view}
        >
          <View style={userIntrestStyle.back_button_view}>
          <TouchableOpacity
          style={userIntrestStyle.back_button_touch}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back-sharp" size={20} color={Colors.black} />
        </TouchableOpacity>
          </View>
          {Dictionary===false?<View>
            <Image
              style={userIntrestStyle.progressbar}
              resizeMode="contain"
              source={require("../../assets/images/Progress_bar_1.png")}
            />
          </View>:null}
          {/* {route?.params?.data === "meTab" ? null : (
            <View style={userIntrestStyle.progress_view}>
              <Progress />
            </View>
          )} */}
        </View>
        <View style={userIntrestStyle.headingContainer}>
          <Text style={[userIntrestStyle.titleText, { paddingHorizontal: 20 }]}>
            {Dictionary
              ? LanguageTranslation(
                  "CLIMATE_SELECTORS_SETTINGS_HEADER",
                  language
                )
              : LanguageTranslation("CLIMATE_SELECTORS_HEADER", language)}
          </Text>
          <Text
            style={[
              userIntrestStyle.subHeading,
              { paddingHorizontal:  20 },
            ]}
          >
            {Dictionary
              ? LanguageTranslation(
                  "CLIMATE_SELECTORS_SETTINGS_SUBHEADER",
                  language
                )
              : LanguageTranslation("CLIMATE_SELECTORS_SUBHEADER", language)}
          </Text>
        </View>
      </>
    );
  };

  const getSelected = (id: any) => {
    return selectedItems.find((value: any) => value?.id === id);
  };
  return (
    <View style={userIntrestStyle.container}>
      <FlatList
        data={data}
        ListHeaderComponent={listHeader}
        ListFooterComponent={
          Dictionary && selectedItems?.length === 0 ? (
            <Button
              style={userIntrestStyle.buttondisable}
              label={
                Dictionary
                  ? LanguageTranslation(
                      "CLIMATE_SELECTORS_SETTINGS_SAVE",
                      language
                    )
                  : LanguageTranslation("CLIMATE_SELECTORS_NEXT", language)
              }
            />
          ) : (
            <Button
              onPress={(item) => handleSaveChnages(item)}
              style={userIntrestStyle.buttonContainer}
              label={
                Dictionary
                  ? LanguageTranslation(
                      "CLIMATE_SELECTORS_SETTINGS_SAVE",
                      language
                    )
                  : LanguageTranslation("CLIMATE_SELECTORS_NEXT", language)
              }
            />
          )
        }
        style={userIntrestStyle.main_view}
        keyExtractor={(item: { id: string }) => item.id}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        renderItem={({ item }: any) => (
          <>
            <TouchableOpacity
              onPress={() => {
                handlePress(item);
              }}
              style={[
                getSelected(item?.id)
                  ? userIntrestStyle.IntesetClick
                  : userIntrestStyle.IntersetView,
                userIntrestStyle.listContainer,
              ]}
            >
              <LinearGradient
                style={userIntrestStyle.gradient_view}
                locations={[0, 0.7, 1]}
                colors={
                  getSelected(item?.id)
                    ? [
                        Colors.gradient_color_1,
                        Colors.gradient_color_2,
                        Colors.gradient_color_2,
                      ]
                    : ["", "", ""]
                }
                start={{ x: 0.4, y: 0.3 }}
                end={{ x: 0.8, y: 1 }}
              >
                <View
                  style={
                    getSelected(item?.id)
                      ? userIntrestStyle?.climate_selected
                      : userIntrestStyle?.climate_container
                  }
                >
                  <Image
                    source={item?.image}
                    style={userIntrestStyle.userIntrestImage}
                  />
                  <Text style={userIntrestStyle.userIntrestText}>
                    {item?.name}
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
      />
    </View>
  );
};

export default UserInterests;
