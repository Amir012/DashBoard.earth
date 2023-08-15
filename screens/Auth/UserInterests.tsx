import { FlatList, Text, View, Image } from "react-native";
import React, { useState } from "react";
import { userIntrestStyle } from "./styles";
import { TouchableOpacity } from "react-native";
import Colors from "constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LoggedInUserId,
  afterAuthDataState,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import Button from "components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ACCESS_TOKEN } from "services/storage";
import { useMutation } from "@apollo/client";
import { LOGIN } from "modules/Auth";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import global from "services/global";

const UserInterests = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const setUserId = useSetRecoilState(LoggedInUserId);

  const [login, { data: loginResponseSimple }] = useMutation(LOGIN);
  const setAuthData = useSetRecoilState(afterAuthDataState);

  const { Segment } = useSegment();

  const [selectedItems, setSelectedItems] = useState([]);

  const handleSignin = (item: any) => {
    let climate_interset: any = [];
    if (item !== "skip") {
      selectedItems?.map((value: any) => {
        const uppercaseValue = value?.Climate_interest.toUpperCase();
        climate_interset.push(uppercaseValue);
      });
    }
    setAuthData(null);
    global.afterAuth = false;
    login({
      variables: {
        email: "Joris+1001@dashboard.earth",
        password: "rfhbHFRV@8GEz5",
      },
    })
      .then(async (result) => {
        const accessToken = result?.data?.login?.apiToken?.accessToken;
        const userId = result?.data?.login?.apiToken?.userId;
        let selectedList = selectedItems.map((item) => item?.name);
        if (item !== "skip") {
          analytics.track("climate_interest_selected", {
            climate_interest: selectedList,
          });
          Segment?.cio?.track(userId, {
            name: "climate_interest_selected",
            data: {
              climate_interest: selectedList,
            },
          });
        }
        if (accessToken && userId) {
          setUserId(userId);
          await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
          await AsyncStorage.setItem("USER_ID", userId);
          await AsyncStorage.setItem("USER_INFO", "defaultUser");
          await AsyncStorage.setItem(
            "climiate_interset",
            JSON.stringify(climate_interset)
          );
        }
        navigation.reset({
          index: 0,
          routes: [{ name: "Loading" }],
        });
      })
      .catch((error) => {
        console.error(error);
      });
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
      Climate_interest: "Garden",
      name: LanguageTranslation("CLIMATE_SELECTORS_1", language),
      image: require("../../assets/images/trees.png"),
    },
    {
      id: "2",
      Climate_interest: "Compost",
      name: LanguageTranslation("CLIMATE_SELECTORS_5", language),
      image: require("../../assets/images/Compost.png"),
    },
    {
      id: "3",
      Climate_interest: "Energy",
      name: LanguageTranslation("CLIMATE_SELECTORS_2", language),
      image: require("../../assets/images/energy.png"),
    },
    {
      id: "4",
      Climate_interest: "Water",
      name: LanguageTranslation("CLIMATE_SELECTORS_6", language),
      image: require("../../assets/images/Frame48097556.png"),
    },
    {
      id: "5",
      Climate_interest: "disaster",
      name: LanguageTranslation("CLIMATE_SELECTORS_3", language),
      image: require("../../assets/images/Frame48097557.png"),
    },
    {
      id: "6",
      Climate_interest: "Rebates",
      name: LanguageTranslation("CLIMATE_SELECTORS_7", language),
      image: require("../../assets/images/freeStuff.png"),
    },
    {
      id: "7",
      Climate_interest: "Habits",
      name: LanguageTranslation("CLIMATE_SELECTORS_4", language),
      image: require("../../assets/images/habits.png"),
    },

    {
      id: "8",
      Climate_interest: "SURPRISE",
      name: LanguageTranslation("CLIMATE_SELECTORS_8", language),
      image: require("../../assets/images/surprise.png"),
    },
  ];

  const listHeader = () => {
    return (
      <>
        <View style={userIntrestStyle.headerContainer}>
          <TouchableOpacity
            style={userIntrestStyle.backButtonContainer}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="chevron-back-sharp"
              size={30}
              color={Colors.black}
              style={userIntrestStyle.backButtonlogo}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handleSignin("skip")}>
            <Text style={userIntrestStyle.skipTextContainer}>
              {LanguageTranslation("CLIMATE_SELECTORS_SKIP", language)}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={userIntrestStyle.headingContainer}>
          <Text style={userIntrestStyle.titleText}>
            {LanguageTranslation("CLIMATE_SELECTORS_HEADER", language)}
          </Text>
          <Text style={userIntrestStyle.subHeading}>
            {LanguageTranslation("CLIMATE_SELECTORS_SUBHEADER", language)}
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
          <Button
            onPress={(item) => handleSignin(item)}
            style={userIntrestStyle.buttonContainer}
            label={LanguageTranslation("CLIMATE_SELECTORS_CTA", language)}
          />
        }
        style={{ flexGrow: 1, marginTop: 30, alignSelf: "center" }}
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
                {
                  backgroundColor: getSelected(item?.id)
                    ? Colors.waterGreen
                    : "#f9f6ea",
                },
                userIntrestStyle.listContainer,
              ]}
            >
              <Image
                source={item?.image}
                style={userIntrestStyle.userIntrestImage}
              />
              <Text style={userIntrestStyle.userIntrestText}>{item?.name}</Text>
            </TouchableOpacity>
          </>
        )}
      />
    </View>
  );
};

export default UserInterests;
